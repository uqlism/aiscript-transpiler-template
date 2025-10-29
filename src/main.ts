// const let が使えます
let name = ""

// function updateName(text: string) でもOK
const updateName = (text: string) => {
    name = text
}

// Ui:render のような名前空間は . で置き換えます
Ui.render([
    Ui.C.textInput({
        default: "",
        // 関数オブジェクトを渡せます
        onInput: updateName
    }),
    Ui.C.button({
        text: "挨拶",
        // オブジェクトの中で関数定義してもOK
        onClick() {
            // テンプレートリテラルも使用可能
            Mk.toast(`Hello ${name}!!`)
        },
    })
])