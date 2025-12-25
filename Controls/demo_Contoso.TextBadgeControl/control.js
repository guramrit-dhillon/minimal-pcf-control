class TextBadgeControl {
  constructor() {}
  updateView(context) {
    const React = Reactv16;
    const label = context.parameters.labelValue.raw || "N/A";
    return React.createElement("span", {
      style: {
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: "12px",
        background: "#e0e0e0",
        color: "#333",
        fontWeight: "bold",
        fontSize: "12px",
        border: "1px solid #bbb"
      }
    }, label);
  }
  getOutputs() { return {}; }
  init() {}
  destroy() {}
}
ComponentFramework.registerControl("Contoso.TextBadgeControl", TextBadgeControl);