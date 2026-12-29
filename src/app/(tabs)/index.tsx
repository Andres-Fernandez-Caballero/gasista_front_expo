import { Link } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Button, Text, View, YStack } from 'tamagui'

export default function HomeScreen() {
  return (
    <View flex={1} items="center" justify="center" m={10} p={24}>
      <YStack w="100%" maxW={520} gap={16}>
        <Text color="#34745c" fontSize={13} fontWeight="700" letterSpacing={1.5}>
          GASISTA · DEMO
        </Text>
        <Text color="#17251f" fontSize={36} fontWeight="700" lineHeight={42}>
          Tu servicio de gas, más simple.
        </Text>
        <Text color="#52635a" fontSize={17} lineHeight={25}>
          Una demo para explorar la app y conocer cómo podemos ayudarte.
        </Text>
        <Link href="/about" asChild>
          <Button>Conocer la app</Button>
        </Link>
      </YStack>
      <StatusBar style="auto" />
    </View>
  )
}
