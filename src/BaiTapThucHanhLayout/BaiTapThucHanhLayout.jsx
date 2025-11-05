import React from "react";
import Banner from "./Banner";
import Item from "./Item";
import Footer from "./Footer";
import Header from "./Header";

const BaiTapThucHanhLayout = () => {
    return (
        <div>
            <Header />
            <Banner />
            <section className="pt-4">
                <div className="container px-lg-5">
                    <div className="row gx-lg-5">
                        <Item />
                        <Item />
                        <Item />
                        <Item />
                        <Item />
                        <Item />
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default BaiTapThucHanhLayout;
