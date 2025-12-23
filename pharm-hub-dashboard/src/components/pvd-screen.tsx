import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import type { Product, Batch, CartItem } from "@/types";
import { nanoid } from "nanoid"; // usei pra gerar uns ids aleatorios pros itens do carrinho
import {
  Search,
  Plus,
  CreditCard,
  Banknote,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type PaymentMethod = "DINHEIRO" | "CREDITO" | "DEBITO" | "PIX";

export function PDVScreen() {
  // --- o que a tela precisa lembrar ---

  const [cart, setCart] = useState<CartItem[]>([]); // os produtos que o cliente quer levar
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("DINHEIRO");
  const [productsDatabase, setProductsDatabase] = useState<Product[]>([]); // os produtos que estao no banco
  const [searchQuery, setSearchQuery] = useState("");

  // estados pro modal de escolha de lote (a parte mais dificil do tcc)
  const [showLotModal, setShowLotModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // puxando os produtos do python assim que a tela abre
  const loadProducts = async (mountedRef: { current: boolean }) => {
    try {
      const products = await api.getProducts();
      if (!mountedRef.current) return;
      setProductsDatabase(products);
    } catch (error) {
      console.error("erro ao carregar produtos do back-end:", error);
    }
  };

  useEffect(() => {
    const mountedRef = { current: true };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProducts(mountedRef);
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // somando o preco de tudo no carrinho
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // quando o vendedor digita o nome e da enter
  const handleSearchAndOpenModal = () => {
    if (!searchQuery.trim()) return;

    // procura no banco local pelo nome ou codigo de barras
    const found = productsDatabase.find(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.ean === searchQuery
    );

    if (found) {
      // se achou o remedio, abre o modal pra escolher o lote antes de ir pro carrinho
      setSelectedProduct(found);
      setShowLotModal(true);
    } else {
      alert("produto nao cadastrado!");
    }
  };

  // conta quantos dias faltam pra vencer (vi isso num video de js)
  const getDaysToExpiry = (expiryDate: string): number => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // quando clica num lote la no modal
  const handleSelectLot = (batch: Batch) => {
    if (!selectedProduct) return;
    const days = getDaysToExpiry(batch.expiry);

    // aqui é o segredo: o item do carrinho fica preso a um ID de lote!
    const newItem: CartItem = {
      id: nanoid(),
      tempId: nanoid(),
      productId: selectedProduct.id,
      batchId: batch.id, // gravando o lote pra dar baixa no estoque depois
      name: selectedProduct.name,
      price: selectedProduct.price,
      quantity: 1,
      lotName: batch.lot,
      expiry: batch.expiry,
      daysToExpiry: days,
    };

    setCart([...cart, newItem]);
    setShowLotModal(false);
    setSelectedProduct(null);
    setSearchQuery("");
  };

  // hora de mandar a venda pro python salvar no sqlite
  const handleFinalizeSale = async () => {
    if (cart.length === 0) return alert("carrinho vazio!");

    try {
      const salePayload = {
        user_id: 1, // logado como dr carlos silva
        client_id: null,
        payment_method: paymentMethod,
        items: cart.map((item) => ({
          batch_id: item.batchId, // mandando o id do lote pro back saber qual caixa saiu
          quantity: item.quantity,
        })),
      };

      await api.createSale(salePayload);
      alert(`venda no ${paymentMethod} feita com sucesso!`);
      setCart([]); // limpa a tela pra proxima venda
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      alert("erro ao salvar a venda... o python ta ok?");
    }
  };

  // arrumando a lista de lotes pra mostrar o que vence antes primeiro (fefo)
  const sortedBatches = selectedProduct?.batches
    ? [...selectedProduct.batches].sort(
        (a, b) => new Date(a.expiry).getTime() - new Date(b.expiry).getTime()
      )
    : [];

  const recommendedBatchId =
    sortedBatches.length > 0 ? sortedBatches[0].id : null;

  return (
    <div className="h-full flex gap-6 p-6">
      {/* LADO ESQUERDO: BUSCA E CARRINHO */}
      <div className="flex-1 flex flex-col gap-4">
        <Card className="border-2 border-primary/20">
          <CardContent className="p-4 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="nome do remedio ou ean..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearchAndOpenModal()
                }
                className="pl-12 h-14 text-lg"
              />
            </div>
            <Button
              size="lg"
              className="h-14"
              onClick={handleSearchAndOpenModal}
            >
              <Plus className="w-5 h-5" />
            </Button>
          </CardContent>
        </Card>

        <Card className="flex-1 overflow-hidden">
          <CardHeader className="bg-muted/30 border-b py-3 text-sm font-bold">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-5">produto</div>
              <div className="col-span-3 text-center">lote/validade</div>
              <div className="col-span-2 text-center">qtd</div>
              <div className="col-span-2 text-right">subtotal</div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-auto">
            {cart.map((item) => (
              <div
                key={item.tempId}
                className="grid grid-cols-12 gap-4 items-center p-4 border-b"
              >
                <div className="col-span-5">
                  <p className="font-bold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    r$ {item.price.toFixed(2)}
                  </p>
                </div>
                <div className="col-span-3 text-center">
                  <p className="text-xs font-mono">{item.lotName}</p>
                  {/* usei cores pra avisar se ta perto de vencer */}
                  <Badge
                    variant={
                      item.daysToExpiry < 30 ? "destructive" : "secondary"
                    }
                  >
                    {item.daysToExpiry} dias
                  </Badge>
                </div>
                <div className="col-span-2 text-center font-bold">
                  x{item.quantity}
                </div>
                <div className="col-span-2 text-right font-bold text-primary">
                  r$ {(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* LADO DIREITO: PAGAMENTO */}
      <div className="w-[380px] flex flex-col gap-4">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Total da Venda</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-4xl font-bold text-primary">
              r$ {subtotal.toFixed(2)}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={paymentMethod === "DINHEIRO" ? "default" : "outline"}
                onClick={() => setPaymentMethod("DINHEIRO")}
                className="h-16 flex-col"
              >
                <Banknote /> <span className="text-[10px]">dinheiro</span>
              </Button>
              <Button
                variant={paymentMethod === "CREDITO" ? "default" : "outline"}
                onClick={() => setPaymentMethod("CREDITO")}
                className="h-16 flex-col"
              >
                <CreditCard /> <span className="text-[10px]">cartão</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button
          size="lg"
          onClick={handleFinalizeSale}
          className="h-16 bg-green-600 hover:bg-green-700 text-lg"
        >
          Finalizar Venda
        </Button>
      </div>

      {/* MODAL FEFO: A ESCOLHA DO LOTE */}
      <Dialog open={showLotModal} onOpenChange={setShowLotModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Qual lote você está pegando?</DialogTitle>
            <DialogDescription>
              O sistema ordena pelo que vence antes!
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-4">
            {sortedBatches.map((batch) => {
              const isRecommended = batch.id === recommendedBatchId;
              return (
                <button
                  key={batch.id}
                  onClick={() => handleSelectLot(batch)}
                  className={`w-full p-4 rounded-lg border-2 text-left ${
                    isRecommended
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-mono font-bold">{batch.lot}</p>
                      <p className="text-xs">estoque: {batch.qty} un</p>
                    </div>
                    <Badge
                      variant={
                        getDaysToExpiry(batch.expiry) < 30
                          ? "destructive"
                          : "outline"
                      }
                    >
                      vencimento: {batch.expiry}
                    </Badge>
                  </div>
                  {isRecommended && (
                    <p className="text-[10px] text-primary mt-1 font-bold">
                      ★ Lote mais antigo (recomendado)
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
