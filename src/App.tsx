import { Grid } from "./Grid";
import { MantineProvider } from "@bamboorose/br-components-2.0";

import "@bamboorose/br-components-2.0/dist/style.css";
function App() {
  return (
    <MantineProvider>
      <Grid />
    </MantineProvider>
  );
}

export default App;
