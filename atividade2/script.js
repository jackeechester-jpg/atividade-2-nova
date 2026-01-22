const botao = document.getElementById('Adicionar')
const localadd = document.getElementById("Lista")

botao.addEventListener('click',function(){
    const nome = document.getElementById('campNome').Value;
    const datanascimento = document.getElementById('data').Value;

    const novoP = document.createElement('P');

    const datahoje = new Date();
    const datadenasci = new Date(datadenascimento);

    const anoatual = datahoje.getUTCFullYear();
    const mesatual = datahoje.getMonth();
    const diaatual = datahoje.getDate ();


    const anoUsuario = DataNasc.getUTCFullYear();
    const mesUsuario = DataNasc.getMonth();
    const diaUsuario = DataNasc.getDate();


    if (anoatual - anoUsuario >18)
    {
        novoP.classList.add('Aprovado');

    }

    else if (mesatual - anoUsuario == 18)
    {
        novoP.classList.add('aprovado')
    }

    if (diaatual >= diaUsuario)
    {
        novoP.classList.add('aprovado');
    }

    else  {

        novoP.classList.add('Reprovado');
    }

