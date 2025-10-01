"use client";
import * as React from "react";
import ReactFlagsSelect from "react-flags-select";

export default function CustomizedDialogs() {
  const [selected, setSelected] = React.useState("US");

  

  return (
    <div>
      <ReactFlagsSelect
        className="lg-select"
        selected={selected}
        onSelect={(code) => setSelected(code)}
        countries={["US", "GB", "FR", "DE", "IT", "NG"]}
        placeholder={selected}
        showSelectedLabel={false}
        showOptionLabel={false}
        selectedSize={30}
        optionsSize={30}
        fullWidth={false}
      />
    </div>
  );
}
