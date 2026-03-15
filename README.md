# CDK Deploy Sample

## 構成

```
cdk-deploy-sample/
├── bin/app.ts                    # エントリポイント
├── lib/sample-stack.ts           # AWSリソース定義（SQS, Lambda, Event Source Mapping）
├── lambda/lambda_function.py     # Lambda関数コード
├── cdk.json                      # CDK設定（エントリポイント、環境のアカウント情報）
├── tsconfig.json
└── package.json
```

## デプロイ手順

```bash
npm install
npx cdk synth -c env=tatsukoni                     # CloudFormationテンプレート生成（確認用）
npx cdk diff -c env=tatsukoni                      # 差分確認
npx cdk bootstrap -c env=tatsukoni --profile xxxxx # 初回実行
npx cdk deploy -c env=tatsukoni --profile xxxxx    # デプロイ
```

## cdk.json について

CDKプロジェクトの設定ファイル。CDK CLIが読み込む起点。

- `app`: `cdk deploy` 実行時に起動されるエントリポイントのコマンド
- `context`: `-c env=tatsukoni` で参照される環境ごとの設定値（アカウントID、リージョン）

## 動作の流れ

1. `cdk deploy -c env=tatsukoni` を実行
2. `cdk.json` の `app` に指定されたコマンド（`npx ts-node bin/app.ts`）が実行される
3. `bin/app.ts` が `-c env=tatsukoni` を受け取り、`cdk.json` の `context.tatsukoni` からアカウント・リージョンを取得
4. `lib/sample-stack.ts` のリソース定義を CloudFormation テンプレートに変換
5. CloudFormation が AWS リソースを作成・更新
