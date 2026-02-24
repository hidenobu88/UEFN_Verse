# Repository Guidelines

## Project Structure & Module Organization
このリポジトリは現在シンプルで、ルート直下の `test.html` のみが対象です。規模が増えたら、ソースは `src/`、テストは `tests/`、静的ファイルは `assets/` に分け、責務が分かる構成にしてください。

## Build, Test, and Development Commands
現時点ではビルドやテストのスクリプトはありません。ローカル確認は HTML を直接開きます。
- `open test.html` (macOS)
将来 JavaScript やアセットを追加する場合は、簡易サーバー（例: `python -m http.server`）を使い、実際のコマンドをここに記載してください。

## Coding Style & Naming Conventions
HTML/CSS は 2 スペースインデント、行長はおおむね 100 文字以内を目安にします。ファイル名は小文字とハイフンの組み合わせ（例: `about-page.html`）を推奨します。ID と class は意味が伝わる kebab-case にしてください。

## Development Notes
HTMLはシンプルに書く
小さな変更でもブラウザで確認する

## Responsive Guidelines
レスポンシブ確認は以下の優先サイズで行う（世界＋日本の使用比率が高い解像度を優先）。
- Mobile: 360x800, 390x844, 393x873, 414x896, 375x812, 375x667
- Tablet: 768x1024, 820x1180, 810x1080, 834x1194, 744x1133, 800x1280
基準端末は「世界的によく使われている端末サイズ」を最優先にして対応すること。

## Frequently Used Device List (DevTools Baseline)
レスポンシブ対応時は次の端末サイズを基準にする。
- iPhone SE: 375x667
- iPhone XR: 414x896
- iPhone 12 Pro: 390x844
- iPhone 14 Pro Max: 430x932
- Pixel 7: 412x915
- Samsung Galaxy S8+: 360x740
- Samsung Galaxy S20 Ultra: 412x915
- Galaxy Fold: 280x653
- Surface Duo: 540x720
- iPad Mini: 768x1024
- iPad Air: 820x1180
- iPad Pro: 1024x1366
- Nest Hub: 1024x600
- Nest Hub Max: 1280x800

## Device-Scoped Editing Rule
レスポンシブ修正は「指定されたデバイス幅のみ」編集すること。
- 指示が `iPhone SE` の場合: `max-width: 375px`（必要なら高さ条件を追加）だけ編集する。
- 指示が `PC` の場合: PC用メディアクエリだけ編集し、モバイル/タブレット側は変更しない。
- 指示されたデバイス以外のルールは、追加・修正・削除しない。
- 共通スタイル（ベースセレクタ）を変更する場合は、事前確認を取る。

## Stability First Rule
ページが崩れないことを最優先に作成してください。アニメーションや複雑な表現でも、ページが崩れる可能性があるなら採用しなくてよいです。基本的には安全な設計を心がけてください。

## Editing Guidelines
編集するときは指示したところだけ変えて基本的の他の部分は維持してください。どうしても変える場合は事前に教えてください

## Rules for Deletion
ファイルやフォルダを削除するときは他に関係のないものは絶対に勝手に削除しないでください。自動の指示だとしても、こちらの指示と関係しているファイルやフォルダのみを対象としてください。

## Image Deletion Rule
画像の削除指示は「画面（表示）から外す」という意味として扱い、ファイル自体は絶対に削除しないでください。ファイル削除が必要な場合は、事前に明確な確認を取ってから実行してください。

## Testing Guidelines
自動テストはまだありません。`test.html` の変更はモダンブラウザで表示・挙動を確認し、コンソールエラーがないことを確認してください。スクリプトを追加する場合は `tests/` に置き、`*.test.js` で命名します。

## Commit & Pull Request Guidelines
Git 履歴がないため慣例は不明です。コミットは命令形で簡潔に（例: `docs: add repository guidelines`、`feat: add homepage layout`）。プルリクエストには概要、テスト結果（手動手順で可）、UI 変更があればスクリーンショットを含めてください。

## Security & Configuration Tips
機密情報や認証情報はコミットしないでください。後で設定が必要になった場合は `.env` に置き、必要な環境変数をこのファイルに記載します。
