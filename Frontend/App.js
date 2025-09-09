import {
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  View,
  StyleSheet,
  Image,
  FlatList,
} from "react-native";
import Item from "./components/Item";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  TextInput,
  Provider as PaperProvider,
  DefaultTheme,
  ActivityIndicator,
} from "react-native-paper";
import { useState } from "react";
import { useFetch } from "./hooks/api/useFetch";

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    outline: "#7994be",
    primary: "#ddc52e",
  },
};

export default function App() {
  const { data, err, loading, fetchData } = useFetch();

  const [selectedId, setSelectedId] = useState();
  const [text, setText] = useState("");
  const handleSubmit = async () => {
    fetchData(text);
  };
  const renderItem = ({ item, index }) => {
    const backgroundColor = index === selectedId ? "#5a6759" : "#eff0ea";
    const color = index === selectedId ? "#eff0ea" : "#2a2b2bff";
    const expand = index == selectedId ? true : false;
    return (
      <View
        style={{
          marginVertical: 5,
          marginInline: 10,
          alignItems: "center",
          height: expand ? 200 : 100,
        }}
      >
        <Item
          item={item}
          onPress={() => setSelectedId(index)}
          backgroundColor={backgroundColor}
          color={color}
          expand={expand}
        />
      </View>
    );
  };
  return (
    <PaperProvider theme={theme}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView edges={["top"]} style={styles.container}>
          <View
            style={{
              marginInline: 10,
            }}
          >
            <TextInput
              selectionColor="#7994be"
              mode="outlined"
              placeholder="what's in you mind..."
              value={text}
              right={<TextInput.Icon icon="magnify" onPress={handleSubmit} />}
              style={{
                width: "100%",
                height: 48,
                backgroundColor: "#eff0ea",
              }}
              dense={true}
              onChangeText={(text) => setText(text)}
              maxLength={100}
            />
          </View>
          {loading ? (
            <ActivityIndicator
              animating={true}
              color={"#ddc52e"}
              size={"large"}
            />
          ) : data && data.length > 0 ? (
            <View style={{ flex: 1 }}>
              <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(_, index) => index.toString()}
                extraData={selectedId}
              />
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={styles.text}>No suggestions</Text>
              <Text style={styles.text}>Found</Text>
              <Image
                style={{ width: 250, height: 250 }}
                source={require("../Frontend/assets/package-box.png")}
              />
            </View>
          )}
          {err && <Text style={styles.text}>Error: {err}</Text>}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#042c6b",
    padding: 8,
  },
  text: {
    fontFamily: "Helvetica Neue",
    fontSize: 40,
    fontWeight: "400",
    letterSpacing: 2,
    lineHeight: 64,
    color: "#ddc52e",
  },
});
