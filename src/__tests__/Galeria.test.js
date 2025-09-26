import { render } from "@testing-library/react-native";

import Galeria from "../Galeria";

test("Renderiza o texto corretamente", () => {

  const { getByText } = render(<Galeria />)

  expect(getByText("Galeria")).toBeTruthy();

})

