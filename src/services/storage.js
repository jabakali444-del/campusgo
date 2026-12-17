import AsyncStorage from "@react-native-async-storage/async-storage";
const STORAGE_KEY = "@campusgo:v1";

export async function loadState() {
  try {
    const savedState = await AsyncStorage.getItem(STORAGE_KEY);
    return savedState ? JSON.parse(savedState) : null;
  } catch (error) {
    console.warn("Could not load local state", error);
    return null;
  }
}
export async function saveState(state) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save local state", error);
  }
}
