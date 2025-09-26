import { render } from "@testing-library/react-native";

import Home from "../Home";

test("Renderiza o texto corretamente", () => {

  const { getByText } = render(<Home />)

  expect(getByText("Página Home")).toBeTruthy();

})

