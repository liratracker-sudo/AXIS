
import React from 'react';
import { useRouter } from 'next/router';
import { Hourglass } from 'lucide-react';
import Button from '@/components/ui/Button';

const BuscarTerapeuta: React.FC = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                <div className="mb-6 flex justify-center">
                    <div className="p-4 bg-primary-100 rounded-full animate-pulse">
                        <Hourglass className="w-12 h-12 text-primary-600 animate-spin-slow" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-neutral-900 mb-4">
                    Buscando o Melhor Match
                </h1>

                <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                    Aguarde um momento, a Axis já está buscando o terapeuta ideal para você.
                    <br />
                    <span className="font-medium text-primary-700">Em até 24 horas o profissional entrará em contato.</span>
                </p>

                <Button
                    variant="outline"
                    onClick={() => router.back()}
                    className="mx-auto"
                >
                    Voltar
                </Button>
            </div>
        </div>
    );
};

export default BuscarTerapeuta;
