import { Text, View, StyleSheet } from 'react-native'

export default function Index() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>¡Hola, Víctor Alejandro Escalona Estrada !</Text>
      <Text style={styles.carrera}>Ingeniero en Sistemas Computacionales, por parte de la Escuela Superior de Cómputo</Text>
      <Text style={styles.metaProfesional}>Mi meta profesional es ser un gran ingeniero en aplicaciones móviles</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#080855',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7ad877',
  },
  metaProfesional: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 10,
  },
  carrera: {
    fontSize: 20,
    color: '#4eafc8',
    marginTop: 10,
  }


})