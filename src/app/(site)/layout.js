import SaleHearder from "../../sections/layout/sale-header/saleHearder";
import Footer from "../../sections/layout/sale-footer"

export default function SiteLayout({ children }) {
    return (
      <section>
        <SaleHearder/>
        {children}
        <Footer/>
      </section>
    );
  }