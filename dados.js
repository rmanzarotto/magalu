/* Todos os dados sao de exemplo. Nada aqui vem de sistema ou cliente real. */
window.P={
  tv:{n:'TV 55" 4K',v:1986,o:'loja',q:'30 out',loc:'Loja Shopping Iguatemi',img:'tv',com:'sala'},
  cafeteira:{n:'Cafeteira expresso',v:429,o:'loja',q:'12 ago',loc:'Loja Shopping Iguatemi',img:'cafeteira',com:'cozinha'},
  fone:{n:'Fone sem fio',v:299,o:'app',q:'21 set',loc:'Pelo app',img:'fone',com:'quarto'},
  soundbar:{est:'loja',n:'Soundbar 2.1',v:899,img:'soundbar',kit:1,pq:'Som mais forte para a TV',com:'sala tv'},
  suporte:{est:'loja',n:'Suporte articulado',v:89.9,img:'suporte',kit:1,pq:'Aceita TV de 55 polegadas',com:'sala tv'},
  cabo:{est:'loja',n:'Cabo HDMI 4K',v:59.9,img:'cabo',kit:1,pq:'Liga a soundbar na TV',com:'sala tv'},
  luminaria:{est:'loja',n:'Luminária de piso',v:149.9,img:'luminaria',pq:'Luz indireta para a sala',com:'sala'},
  poltrona:{est:'app',n:'Poltrona redonda',v:649,img:'poltrona',pq:'Um lugar a mais na sala',com:'sala'},
  mesinha:{est:'app',n:'Mesa lateral',v:219,img:'mesinha',pq:'Apoio para o quarto',com:'quarto'}
};
window.OFERTAS=[
  {c:'am',f:'of-kit',t:'Som de cinema na sua TV',s:'Kit com R$ 50,00 a menos',a:'data-vai="kit"'},
  {c:'az',f:'of-pontos',t:'Ponto da loja vale no app',s:'E o do app vale na loja',a:'data-vai="pontos"'},
  {c:'ceu',f:'of-instala',t:'A gente instala a TV',s:'Sem custo, no dia que der',a:'data-folha="instala" data-arg="tv"'}];
window.CORR=[['tv','TV e som','soundbar'],['sala','Sala','poltrona'],['quarto','Quarto','mesinha'],['loja','Retirar hoje','luminaria']];
window.KIT=['soundbar','suporte','cabo'];
window.ETAPAS=[
  {t:'Comprada na loja',s:'30 out, 14h32. Loja Shopping Iguatemi',c:'Na loja'},
  {t:'No depósito',s:'31 out, 9h10. Centro de distribuição São Paulo',c:'No depósito'},
  {t:'A caminho',s:'4 nov, 8h30. Saiu para entrega',c:'A caminho'},
  {t:'Em casa',s:'4 nov, até 18h. Rua das Flores, 123',c:'Em casa'}];
window.AVISOS=[
  {id:1,g:'pedido',o:'loja',t:'Sua TV saiu para entrega',s:'Chega hoje, até 18h.',q:'Hoje, 8h30',v:'caminho'},
  {id:2,g:'beneficio',o:'junto',t:'Você ganhou 1.986 pontos',s:'Um ponto por real da compra na loja.',q:'30 out',v:'pontos'},
  {id:3,g:'pedido',o:'loja',t:'A nota da TV está guardada',s:'Vale para troca e garantia, sem o papel.',q:'30 out',v:'item/tv/nota'},
  {id:4,g:'beneficio',o:'app',t:'Três produtos servem na sua TV',s:'Cashback em dobro até 30 nov.',q:'31 out',v:'kit'}];
window.FALAS={
  onde:['Onde está a minha TV?','Saiu do depósito hoje, 8h30, e chega até 18h na Rua das Flores, 123.',['Ver o caminho','caminho']],
  troca:['Como eu troco?','Você tem 7 dias depois que a TV chegar. A nota já está aqui, não precisa do papel.',['Pedir troca','item/tv/troca']],
  cash:['O que é cashback em dobro?','Produto que serve na sua compra da loja devolve 4% do valor. Nos outros, volta 2%.',['Ver o kit','kit']],
  dados:['Que dados a loja passou?','O produto, a data e a loja. Você vê e muda isso quando quiser.',['Ver meus dados','dados']]
};
