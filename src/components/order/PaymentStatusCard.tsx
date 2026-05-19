"use client";

import { AlertCircle, CheckCircle, Clock, Loader2, Phone, RefreshCw, Smartphone } from "lucide-react";
import { TransactionStatus } from "@/types/order";

interface PaymentStatusCardProps {
    status: TransactionStatus;
    flashError?: string | null;
    isRetrying: boolean;
    isChecking: boolean;
    retryMobileNumber: string;
    onMobileNumberChange: (value: string) => void;
    onRetry: () => void;
    onCheck: () => void;
    paymentMethod?: string;
    pollCount: number;
}

const MAX_CHECKS = 3;

export default function PaymentStatusCard({
    status,
    flashError,
    isRetrying,
    isChecking,
    retryMobileNumber,
    onMobileNumberChange,
    onRetry,
    onCheck,
    paymentMethod,
    pollCount,
}: PaymentStatusCardProps) {
    const isKelPay = paymentMethod !== "stripe";

    if (status === "SUCCESS") {
        return (
            <div className="mb-6 rounded-lg bg-green-50 p-4 border-2 border-green-200 animate-in zoom-in-95 duration-500 shadow-md flex items-center gap-4">
                <CheckCircle className="h-8 w-8 text-green-500 shrink-0" />
                <div>
                    <h3 className="text-sm font-bold text-green-800">Paiement confirmé</h3>
                    <p className="text-xs text-green-700 mt-0.5">
                        Votre paiement a été reçu. Votre commande est en cours de traitement.
                    </p>
                </div>
            </div>
        );
    }

    if (status === "INITIATED") {
        return (
            <div className="mb-6 rounded-lg bg-yellow-50 p-4 border-2 border-yellow-200 animate-in zoom-in-95 duration-500 shadow-md flex items-center gap-4">
                <Loader2 className="h-7 w-7 text-yellow-500 shrink-0 animate-spin" />
                <div>
                    <h3 className="text-sm font-bold text-yellow-800">Demande de paiement envoyée…</h3>
                    <p className="text-xs text-yellow-700 mt-0.5">
                        La demande est en cours de traitement par l'opérateur Mobile Money.
                    </p>
                </div>
            </div>
        );
    }

    if (status === "PENDING" || status === "WAITING_FOR_CUSTOMER") {
        const isPending = status === "PENDING";
        return (
            <div className="mb-6 rounded-lg bg-blue-50 p-4 border-2 border-blue-300 animate-in zoom-in-95 duration-500 shadow-md">
                <div className="flex items-start gap-4">
                    <Smartphone className={`h-7 w-7 shrink-0 text-blue-500 ${isPending ? "animate-pulse" : ""}`} />
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-blue-800">
                            {isPending
                                ? "En attente de votre confirmation PIN"
                                : "Action requise sur votre téléphone"}
                        </h3>
                        <p className="text-xs text-blue-700 mt-0.5">
                            {isPending
                                ? "Vérifiez votre téléphone et entrez votre code PIN Mobile Money pour confirmer le paiement."
                                : "Votre opérateur Mobile Money attend votre validation. Consultez votre téléphone."}
                        </p>
                    </div>
                </div>
                <div className="mt-3 flex justify-end">
                    <button
                        disabled={isChecking || pollCount >= MAX_CHECKS}
                        onClick={onCheck}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md font-bold text-xs hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {isChecking ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Vérification…</span>
                            </>
                        ) : (
                            <>
                                <RefreshCw size={14} />
                                <span>
                                    Vérifier le statut
                                    {pollCount > 0 && ` (${MAX_CHECKS - pollCount} restante${MAX_CHECKS - pollCount > 1 ? "s" : ""})`}
                                </span>
                            </>
                        )}
                    </button>
                </div>
                {pollCount >= MAX_CHECKS && (
                    <p className="text-[11px] text-blue-500 mt-2 text-right">
                        Limite de vérifications atteinte. Contactez le support si le problème persiste.
                    </p>
                )}
            </div>
        );
    }

    // '' | 'INIT_FAILED' | 'FAILED'
    return (
        <div className="mb-6 rounded-lg bg-red-50 p-4 border-2 border-red-200 animate-in zoom-in-95 duration-500 shadow-md">
            <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-500 animate-pulse shrink-0 mt-0.5" />
                <div className="flex-1">
                    <h3 className="text-sm font-bold text-red-800">
                        {status === "FAILED" ? "Paiement échoué" : "Paiement non initié"}
                    </h3>
                    <p className="text-xs text-red-700 mt-0.5">
                        {flashError ||
                            (status === "FAILED"
                                ? "Le paiement a été refusé ou a expiré. Entrez votre numéro ci-dessous pour initialiser un nouveau paiement."
                                : "L'initialisation du paiement a échoué. Veuillez réessayer ou contacter le support.")}
                    </p>
                </div>
            </div>

            {isKelPay && (
                <div className="mt-3">
                    <label className="block text-xs font-semibold text-red-700 mb-1">
                        <Phone size={11} className="inline mr-1" />
                        Numéro Mobile Money
                    </label>
                    <input
                        type="tel"
                        inputMode="numeric"
                        placeholder="ex: 0810000000"
                        value={retryMobileNumber}
                        onChange={(e) => onMobileNumberChange(e.target.value.replace(/\D/g, ""))}
                        className="w-full border border-red-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 bg-white"
                    />
                </div>
            )}

            <div className="mt-3 flex justify-end">
                <button
                    disabled={isRetrying || (isKelPay && retryMobileNumber.length < 9)}
                    onClick={onRetry}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md font-bold text-xs hover:bg-red-700 transition disabled:opacity-50"
                >
                    {isRetrying ? (
                        <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>Tentative…</span>
                        </>
                    ) : (
                        <>
                            <RefreshCw size={14} />
                            <span>{status === "FAILED" ? "Nouveau paiement" : "Réessayer le paiement"}</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
