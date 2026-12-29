import { Link } from 'expo-router'
import { Button, Text, YStack } from 'tamagui'

export default function AboutScreen() {
  return (
    <YStack flex={1} items="center" justify="center" p={24} bg="#f4f7f5">
      <YStack w="100%" maxW={520} gap={16}>
        <Text color="#34745c" fontSize={13} fontWeight="700" letterSpacing={1.5}>
          ACERCA DE
        </Text>
        <Text color="#17251f" fontSize={32} fontWeight="700" lineHeight={38}>
          Gasista, a un toque.
        </Text>
        <Text color="#52635a" fontSize={16} lineHeight={24}>
          Esta demo muestra el punto de partida para pedir ayuda, coordinar un
          trabajo y seguir cada servicio desde el celular.
        </Text>

        <YStack gap={8} p={20} bg="#ffffff" rounded={14}>
          <Text color="#17251f" fontSize={17} fontWeight="700">
            Qué vas a encontrar
          </Text>
          <Text color="#52635a" fontSize={15}>
            • Atención clara y directa
          </Text>
          <Text color="#52635a" fontSize={15}>
            • Servicios para tu hogar
          </Text>
          <Text color="#52635a" fontSize={15}>
            • Una experiencia simple de usar
          </Text>
        </YStack>

        <Link href="/(tabs)/index" asChild>
          <Button variant="outlined">Volver al inicio</Button>
        </Link>
      </YStack>
    </YStack>
  )
}
