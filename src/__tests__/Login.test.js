import { render } from "@testing-library/react-native";

import Login from "../Login";

test("Renderiza o texto corretamente", () => {

  const { getByText } = render(<Login />)

  expect(getByText("Entrar")).toBeTruthy();

})

