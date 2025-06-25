import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6D3914',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  container2: {
    flex: 1,
    backgroundColor: '#4C2B08',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#ab7743',
    borderColor: '#84593d',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#000',
    fontFamily: 'System',
    elevation: 2,
  },
  title: {
    fontSize: 28,
    color: '#b87d2d',
    fontWeight: '600',
    letterSpacing: 1,
    fontFamily: 'System',
  },
  button: {
    backgroundColor: '#ab7743',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderColor: '#84593d',
    borderRadius: 8,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row"
  },
  buttonText: {
    color: '#925222',
    fontSize: 25,
    fontWeight: 'bold',
  },
});
