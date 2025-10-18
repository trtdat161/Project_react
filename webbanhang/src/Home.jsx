import { Menu } from "./Menu";
import { Header } from "./Header";
import { Body } from "./Body";
import { Footer } from "./Footer";
import { Products } from "./Products";

export function Home() {
  return (
    <>
      <Header />
      <Menu />
      <Body sp={Products} />
      <Footer />
    </>
  );
}
