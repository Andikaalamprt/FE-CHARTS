export const PRICING = (annual) => [
    {
        name: "Demo",
        price: 0,
        features: ["Basic metrics"],
    },
    {
        name: "Pro",
        price: annual ? 20 : 25,
        features: ["AI Signals"],
    },
]