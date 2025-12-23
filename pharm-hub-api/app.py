from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os 

app = Flask(__name__)

# ativando o cors pq o front em react nao conectava sem isso
CORS(app)

# configurando o sqlite. usei banco local pra facilitar 
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///farmacia.db' 
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# o sqlalchemy ajuda a nao ter que ficar escrevendo insert e select na mao
db = SQLAlchemy(app)

# --- tabelas do sistema ---

class User(db.Model):
    # controle de quem loga no sistema 
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), nullable=False) 

class Client(db.Model):
    # cliente e cpf pra rastrear que a anvisa pede
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    document = db.Column(db.String(20), unique=True) 

class Product(db.Model):
    # cadastro do produto. a quantidade fica na tabela de lotes
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    ean = db.Column(db.String(13), unique=True) 
    price = db.Column(db.Float, nullable=False)
    min_stock = db.Column(db.Integer, default=10) 
    max_stock = db.Column(db.Integer, default=100)
    batches = db.relationship('Batch', backref='product', lazy=True)

class Batch(db.Model):
    # aqui é onde o fefo acontece. cada lote tem seu vencimento
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    lot_number = db.Column(db.String(50), nullable=False) 
    expiry_date = db.Column(db.Date, nullable=False) # data crítica
    quantity = db.Column(db.Integer, nullable=False)

class Sale(db.Model):
    # registro da venda
    id = db.Column(db.Integer, primary_key=True)
    client_id = db.Column(db.Integer, db.ForeignKey('client.id'), nullable=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    total = db.Column(db.Float, nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)
    items = db.relationship('SaleItem', backref='sale', lazy=True)

class SaleItem(db.Model):
    # detalhe da venda ligado no lote pra saber exatamente o que saiu
    id = db.Column(db.Integer, primary_key=True)
    sale_id = db.Column(db.Integer, db.ForeignKey('sale.id'), nullable=False)
    batch_id = db.Column(db.Integer, db.ForeignKey('batch.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    price_at_moment = db.Column(db.Float, nullable=False)

# cria as tabelas se nao existirem
with app.app_context():
    db.create_all()

# --- api ---

@app.route('/users', methods=['POST'])
def create_user():
    data = request.json
    new_user = User(name=data['name'], role=data['role'])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({'message': 'ok', 'id': new_user.id}), 201

@app.route('/products', methods=['POST'])
def create_product():
    data = request.json
    new_prod = Product(
        name=data['name'],
        ean=data.get('ean'),
        price=data['price']
    )
    db.session.add(new_prod)
    db.session.commit()
    return jsonify({'id': new_prod.id}), 201

@app.route('/products/<int:product_id>/batches', methods=['POST'])
def add_batch(product_id):
    # cadastrando o lote que chegou do fornecedor
    data = request.json
    expiry = datetime.strptime(data['expiry_date'], '%Y-%m-%d').date()
    
    new_batch = Batch(
        product_id=product_id,
        lot_number=data['lot_number'],
        expiry_date=expiry,
        quantity=data['quantity']
    )
    db.session.add(new_batch)
    db.session.commit()
    return jsonify({'message': 'estoque atualizado'}), 201

@app.route('/clients', methods=['POST'])
def create_client():
    data = request.json
    new_client = Client(name=data['name'], document=data.get('document'))
    db.session.add(new_client)
    db.session.commit()
    return jsonify({'id': new_client.id}), 201

@app.route('/clients', methods=['GET'])
def list_clients():
    clients = Client.query.all()
    return jsonify([{'id': c.id, 'name': c.name} for c in clients])

@app.route('/sales', methods=['POST'])
def make_sale():
    # logica principal da venda com baixa de estoque
    data = request.json
    total_sale = 0
    
    try:
        new_sale = Sale(
            user_id=data['user_id'],
            client_id=data.get('client_id'),
            total=0,
            date=datetime.now()
        )
        db.session.add(new_sale)
        db.session.flush() # pra pegar o id antes do comit
        
        for item in data['items']:
            batch = Batch.query.get(item['batch_id'])
            
            # validando validade e estoque antes de fechar
            if batch.expiry_date < datetime.now().date():
                 return jsonify({'error': 'produto vencido no lote'}), 400
            
            if batch.quantity < item['quantity']:
                return jsonify({'error': 'estoque insuficiente'}), 400
            
            batch.quantity -= item['quantity']
            
            sale_item = SaleItem(
                sale_id=new_sale.id,
                batch_id=batch.id,
                quantity=item['quantity'],
                price_at_moment=batch.product.price
            )
            
            total_sale += batch.product.price * item['quantity']
            db.session.add(sale_item)
            
        new_sale.total = total_sale
        db.session.commit()
        
        return jsonify({'message': 'venda ok', 'total': total_sale}), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@app.route('/sales', methods=['GET'])
def list_sales():
    # lista as vendas 
    sales = Sale.query.order_by(Sale.date.desc()).all()
    output = []
    for s in sales:
        output.append({
            'id': s.id,
            'total': s.total,
            'date': s.date.isoformat(),
            'lot': s.items[0].batch.lot_number if s.items else "" 
        })
    return jsonify(output)

@app.route('/products', methods=['GET'])
def list_products():
    # manda os lotes ordenados por data pro front sugerir a ordem
    products = Product.query.all()
    output = []
    for p in products:
        batches = Batch.query.filter_by(product_id=p.id).order_by(Batch.expiry_date).all()
        
        output.append({
            'id': p.id,
            'name': p.name,
            'price': p.price,
            'batches': [{'id': b.id, 'lot': b.lot_number, 'qty': b.quantity} for b in batches if b.quantity > 0]
        })
    return jsonify(output)

if __name__ == '__main__':
    app.run(debug=True)