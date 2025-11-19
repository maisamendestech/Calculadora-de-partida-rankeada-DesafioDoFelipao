function calcularRankeadas(vitorias , derrotas){
    let saldo = vitorias - derrotas;
    let nivel = "";

        if(vitorias <= 10){ nivel = "Ferro";

        }else if(vitorias <= 20){ nivel = "Bronze";

        }else if(vitorias <= 50){ nivel = "Prata";

        }else if(vitorias <= 80){ nivel = "Ouro";

        }else if(vitorias <= 90){ nivel = "Diamante";

        }else if(vitorias <= 100){ nivel = "Lendario";

        }else if(vitorias >= 101){ nivel = "Imortal"

        }
    let mensagem =("O heroi tem o saldo de: " + saldo + " pontos" + " e esta no nivel: " + nivel);
    return mensagem
}
    let vitoriasDoJogador = 300;
    let derrotasDoJogador = 100;

    let resultado = calcularRankeadas(vitoriasDoJogador , derrotasDoJogador);
    console.log(resultado);