# aiscript-transpiler-template

aiscript-transpilerの簡単なサンプル

# 使い方

1. このリポジトリのテンプレートを使用して新しいリポジトリを作成しよう
githubのブラウザ画面上でできるぞ！

2. ローカルにクローンして npm install | yarn install | bun install
好きなのを使おう！
このリポジトリの開発者はbunを使っているぞ！

3. playを作る
自分のmisskeyサーバー上で新しくPlayを作ろう！
PlayのURLを確認しておこう! => https://SERVER_DOMAIN/play/PLAY_ID 

3. package.json の scripts を編集する
```jsonc
{
  // 省略
  "scripts": {
    "deploy:bun": "bun --env-file .env aiscript-transpile deploy src/main.ts SERVER_DOMAIN PLAY_ID",
    "deploy:npx": "bun --env-file .env aiscript-transpile deploy src/main.ts SERVER_DOMAIN PLAY_ID",
    "deploy:yarn": "bun --env-file .env aiscript-transpile deploy src/main.ts SERVER_DOMAIN PLAY_ID",
  },
  // 省略
}
```
SERVER_DOMAIN と PLAY_ID を3.で確認した文字列に変更だ！

4. APIトークンを発行する

misskeyのサーバーにログインして、設定 > サービス連携 > API > アクセストークンの発行

適当な名前と↓二つの権限をONにして、アクセストークンを発行
- ✅Playを見る
- ✅Playを操作する

画面に表示された文字列(=APIトークン)をメモっておこう

5. envファイルを作る
リポジトリの.env.sampleをコピーして.envファイルを作ろう
そして中身を編集しよう
```
API_TOKEN=さっきメモったAPIトークン
```

6. Playをコマンドで更新しよう

自分の使っている環境に合わせてコマンドを実行してPlayを更新しよう
```sh
$ bun deploy:bun
$ npx deploy:npx
$ yarn deploy:yarn
```

5. 更新を確認しよう
作ったPlayをブラウザで再読み込みすれば、名前入力欄と挨拶ボタンがあるPlayになっているはず…！

お疲れさまでした!!

ここまでくれば準備完了! `src/main.ts` を編集してお好きなPlayを作ってみてくださいね
