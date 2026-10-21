import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TextInput, Button } from 'react-native';

import { Navbar } from '../../src/components/Navbar';

export default function Login({ navigation }) {
  return (
    <View style={styles.container}>
      {/* <Navbar /> */}

      <ScrollView style={styles.scrollViewStyle}>
        <Text>Quanto mais uma pessoa paga de superada mais eu sei que essa pessoa não superou nada. Quanto mais uma pessoa paga de que não tem que provar nada pra ninguém, mais eu sei que ela sente que tem que provar. O que é engraçado, porque essas pessoas acabam provando o que tentam negar com o próprio movimento. E eu fico rindo disso, mas no fundo sei que é só constatar isso e seguir em frente, não devo ficar me preocupando em excesso com a evolução espiritual de ninguém em particular. Nem mesmo meus pais, amigos ou familiares mais próximos. Mas de qualquer forma, eu acho cômico como o ser humano consegue se emburrecer, na tentativa de tentar simplificar coisas, como quem diz que o objetivo da vida é ser feliz. O objetivo da vida não é ser feliz, isso é ridículo. É papo de adolescente. A forma mais fácil e rápida de se tornar infeliz é buscar a felicidade na maior parte, ou o tempo todo. E o medo de odiar? De se indignar? E o medo de procurar a verdade e descobrir que viveu na mentira o tempo todo? São medos assim que impedem as pessoas de caminhar. A gente planeja, planeja e planeja, e pode morrer planejando sem realizar nada do que planejou. Não é cômico? Vamos todos morrer um dia. E aí? Vamos chegar pra Deus e dizer o que pra ele? Eu acho engraçado como tem gente que parece não ter espelho em casa. Essa gente não consegue enxergar a própria miséria. Não, preferem maquiar tudo. Fugir do sol, fazer dieta, e não pensar no dia de amanhã. Às vezes eu penso: conhecimento é uma benção, conhecimento é uma maldição. Quem tem olho pra ver o bem, tem olho pra ver o mal. Afinal, que diferença faz, sabe? Tipo, os pecadores mudam, mas os pecados são os mesmos. Não existe truque novo, existe bobo novo caindo em truque velho. Daí a gente começa a entender como a coisa funciona, como as pessoas agem. O medo é um grande obstáculo, movidos pelo medo somos capazes das maiores atrocidades, ou das maiores hipocrisias. Tudo para manter o status quo. Tudo para não ser inconveniente. Mas e aí? Daí que a vida passa e esse circo continua.</Text>
        <Text>Quanto mais uma pessoa paga de superada mais eu sei que essa pessoa não superou nada. Quanto mais uma pessoa paga de que não tem que provar nada pra ninguém, mais eu sei que ela sente que tem que provar. O que é engraçado, porque essas pessoas acabam provando o que tentam negar com o próprio movimento. E eu fico rindo disso, mas no fundo sei que é só constatar isso e seguir em frente, não devo ficar me preocupando em excesso com a evolução espiritual de ninguém em particular. Nem mesmo meus pais, amigos ou familiares mais próximos. Mas de qualquer forma, eu acho cômico como o ser humano consegue se emburrecer, na tentativa de tentar simplificar coisas, como quem diz que o objetivo da vida é ser feliz. O objetivo da vida não é ser feliz, isso é ridículo. É papo de adolescente. A forma mais fácil e rápida de se tornar infeliz é buscar a felicidade na maior parte, ou o tempo todo. E o medo de odiar? De se indignar? E o medo de procurar a verdade e descobrir que viveu na mentira o tempo todo? São medos assim que impedem as pessoas de caminhar. A gente planeja, planeja e planeja, e pode morrer planejando sem realizar nada do que planejou. Não é cômico? Vamos todos morrer um dia. E aí? Vamos chegar pra Deus e dizer o que pra ele? Eu acho engraçado como tem gente que parece não ter espelho em casa. Essa gente não consegue enxergar a própria miséria. Não, preferem maquiar tudo. Fugir do sol, fazer dieta, e não pensar no dia de amanhã. Às vezes eu penso: conhecimento é uma benção, conhecimento é uma maldição. Quem tem olho pra ver o bem, tem olho pra ver o mal. Afinal, que diferença faz, sabe? Tipo, os pecadores mudam, mas os pecados são os mesmos. Não existe truque novo, existe bobo novo caindo em truque velho. Daí a gente começa a entender como a coisa funciona, como as pessoas agem. O medo é um grande obstáculo, movidos pelo medo somos capazes das maiores atrocidades, ou das maiores hipocrisias. Tudo para manter o status quo. Tudo para não ser inconveniente. Mas e aí? Daí que a vida passa e esse circo continua.</Text>
      </ScrollView>

      <Text>Open up App.js to start working on your app!</Text>
      <TextInput placeholder='teste'></TextInput>
      <Button 
        onClick={console.log("Bahtchê!")}
        
        title='Botão' 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scrollViewStyle: {
    backgroundColor: '#a1639e',
    maxHeight: '50%'
  },

  container: {
    flex: 1,
    backgroundColor: '#a0c7f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
