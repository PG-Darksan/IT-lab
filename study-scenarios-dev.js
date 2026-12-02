(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var DEV_SCENARIOS = [
    // =========================================================================
    // 1. Java SE Bronze（8問）
    // =========================================================================
    {
      id: "sc-java2-bronze-primitive-vs-array-ref",
      termId: "pass-by-value-reference",
      examCodes: ["java-bronze", "java-silver"],
      domain: "データ型・参照と配列",
      prompt: "次の Java コードを実行したとき、標準出力に表示される値はどれか。`static void modify(int x, int[] y) { x = 50; y[0] = 77; y = new int[]{0, 0}; }` に対し、`main` メソッドで `int a = 10; int b = a; b = 20; int[] arr1 = {1, 2, 3}; int[] arr2 = arr1; arr2[1] = 99; modify(a, arr1); System.out.println(a + \",\" + arr1[0] + \",\" + arr1[1]);` を実行する。",
      choices: [
        "50,0,0",
        "10,77,99",
        "20,77,99",
        "10,1,2"
      ],
      correct: 1,
      explanation: "Java の引数渡しはすべて値渡しです。プリミティブ型 `a` は値 `10` がコピーされるため、`b = 20` やメソッド内の `x = 50` は `a` に影響せず `10` のままです。配列 `arr1` は参照（アドレス値）がコピーされるため、`arr2[1] = 99` とメソッド内の `y[0] = 77` は同一配列オブジェクトを変更します。一方、メソッド内の `y = new int[]{0, 0}` はローカル引数変数 `y` の参照先を付け替えるだけで呼び出し元の `arr1` には影響しないため、出力は `10,77,99` になります。`50,0,0` は参照渡しと誤解した値、`20,77,99` はプリミティブ代入を共有と誤解した値、`10,1,2` は配列要素の更新を見落とした値です。"
    },
    {
      id: "sc-java2-bronze-short-circuit-precedence",
      termId: "variable",
      examCodes: ["java-bronze"],
      domain: "演算子・短絡評価と優先順位",
      prompt: "次の Java コードを実行したときの結果として正しいものはどれか。`int x = 0; String s = null; if (s != null && s.length() > 0) { x += 10; } if (s == null || ++x > 0) { x += 1; } if (s != null & ++x > 0) { x += 100; } System.out.println(x);`",
      choices: [
        "1つ目の `if` 文で `s.length()` が評価され、`NullPointerException` が発生する",
        "`1` が出力される（3つ目の `if` 文でも左辺が偽のため `++x` はスキップされる）",
        "`3` が出力される（2つ目・3つ目の `if` 文の両方で `++x` が実行される）",
        "`2` が出力される（例外は発生せず、3つ目の `if` 文の `&` でのみ `++x` が実行される）"
      ],
      correct: 3,
      explanation: "1つ目の `&&` は短絡評価（ショートサーキット）のため左辺 `s != null` が `false` の時点で右辺 `s.length() > 0` を評価せず、`NullPointerException` は発生しません。2つ目の `||` も短絡評価のため左辺 `s == null` が `true` の時点で右辺 `++x > 0` をスキップし、`x += 1` で `x` は `1` になります。3つ目の `&` は非短絡の論理積なので左辺が `false` でも右辺 `++x > 0` が必ず評価されて `x` が `2` になり（式全体は `false` のため `x += 100` は不実行）、最終的に `2` が出力されます。`NullPointerException` は `&` を使った場合の誤解、`1` は `&` を短絡と誤解、`3` は `||` が右辺も評価すると誤解したものです。"
    },
    {
      id: "sc-java2-bronze-switch-fallthrough",
      termId: "variable",
      examCodes: ["java-bronze"],
      domain: "制御構文・switchのフォールスルー",
      prompt: "次の Java コードを実行したとき、`msg` の最終値として正しいものはどれか。`int rank = 2; String msg = \"\"; switch (rank) { case 1: msg += \"A\"; case 2: msg += \"B\"; default: msg += \"D\"; case 3: msg += \"C\"; break; case 4: msg += \"E\"; }`",
      choices: [
        "`default` が末尾以外に記述されているためコンパイルエラーになる",
        "\"B\"（一致した `case 2` のみが実行され、`default` はスキップされる）",
        "\"BDC\"（`case 2` から `default` と `case 3` へフォールスルーし、`break` で抜ける）",
        "\"BC\"（`case 2` から `case 3` へフォールスルーするが、`default` は不一致時のみ実行される）"
      ],
      correct: 2,
      explanation: "Java の `switch` 文では `default` ラベルは途中に配置しても文法上有効でありコンパイルエラーになりません。また `break` がない場合、最初に一致した `case 2`（\"B\"）から後続の文へ順にフォールスルーし、途中に `default` があってもそのまま通過して実行（\"BD\"）され、さらに `case 3`（\"BDC\"）の `break;` で抜けます。`\"B\"` は `break` が暗黙に入るという誤解、`\"BC\"` はフォールスルー時に `default` が飛ばされるという典型的な誤解です。"
    },
    {
      id: "sc-java2-bronze-constructor-default",
      termId: "inheritance",
      examCodes: ["java-bronze", "java-silver"],
      domain: "クラス定義・コンストラクタと継承",
      prompt: "親クラス `class Vehicle { String id; Vehicle(String id) { this.id = id; } }` を継承し、子クラス `class Car extends Vehicle { Car() { System.out.println(\"Car\"); } }` を定義してコンパイルした。このときの挙動と適切な修正方法として正しいものはどれか。",
      choices: [
        "`Vehicle` に引数付きコンストラクタがあるためデフォルトコンストラクタが自動生成されず、`Car()` 先頭に暗黙挿入される `super();` が見つからずコンパイルエラーになる。`Car()` 先頭で `super(\"default\");` を呼ぶか `Vehicle()` を定義して修正する",
        "`Vehicle` には常に引数なしのデフォルトコンストラクタが自動生成されるため正常にコンパイルでき、`id` は `null` のまま \"Car\" が出力される",
        "コンパイルは成功するが、実行時に `Vehicle` のフィールド `id` が未初期化のため `NullPointerException` がスローされる",
        "`Car()` の中で `System.out.println(\"Car\");` の直後に `super(\"default\");` を追記すればコンパイルエラーを解消できる"
      ],
      correct: 0,
      explanation: "Java ではコンストラクタを1つも定義しない場合に限りコンパイラが引数なしのデフォルトコンストラクタを自動生成します。`Vehicle(String id)` を明示した時点で `Vehicle()` は生成されないため、`Car()` 先頭に暗黙挿入される `super();` が解決できずコンパイルエラーになります。修正には `Car()` の1行目で `super(\"default\");` を明示呼び出しするか、`Vehicle()` を追加します。なお `super(...)` や `this(...)` は必ずコンストラクタの先頭行に記述する必要があり、他の文の後に書くとコンパイルエラーになります。"
    },
    {
      id: "sc-java2-bronze-override-super",
      termId: "overloading-overriding",
      examCodes: ["java-bronze", "java-silver"],
      domain: "継承・オーバーライド規則とsuper",
      prompt: "親クラス `Base` に `protected Number calc(int x) { return x * 2; }` が定義されている。サブクラス `Sub extends Base` において、`@Override` アノテーションを付けて `calc` を正しくオーバーライドできるメソッド宣言はどれか。",
      choices: [
        "`private Integer calc(int x) { return x * 3; }`",
        "`public Integer calc(int x) { return super.calc(x).intValue() + 1; }`",
        "`public double calc(int x) { return x * 2.5; }`",
        "`public Number calc(long x) { return x * 2; }`"
      ],
      correct: 1,
      explanation: "オーバーライドでは「同じメソッド名・同じ引数リスト」「親と同等以上のアクセス修飾子（`protected` → `public` は許可）」「親と同一またはサブタイプ（共変戻り値：`Number` → `Integer` は許可）」を満たす必要があり、内部から `super.calc(x)` で親実装も呼び出せます。`private Integer calc(int x)` はアクセス修飾子を狭めているためコンパイルエラー、`public double calc(int x)` はプリミティブ型 `double` が `Number` のサブタイプではないためコンパイルエラー、`public Number calc(long x)` は引数型が異なるオーバーロードであり `@Override` によりコンパイルエラーになります。"
    },
    {
      id: "sc-java2-bronze-access-modifiers",
      termId: "encapsulation",
      examCodes: ["java-bronze", "java-silver"],
      domain: "アクセス修飾子・パッケージ境界",
      prompt: "パッケージ `pkgA` に `public class Parent { private int a = 1; int b = 2; protected int c = 3; public int d = 4; }` がある。別パッケージ `pkgB` の `public class Child extends Parent` のメソッド `void test(Parent p, Child ch)` 内で、`this.a`、`this.b`、`this.c`、`p.c`、`ch.c`、`p.d` にアクセスしたとき、コンパイルエラーにならず参照できる組み合わせはどれか。",
      choices: [
        "`this.b`、`this.c`、`p.c`、`ch.c`、`p.d` の5つすべて",
        "`this.c`、`p.c`、`ch.c`、`p.d` の4つ",
        "`this.c` と `p.d` の2つのみ（他インスタンス `ch.c` にはアクセスできない）",
        "`this.c`、`ch.c`、`p.d` の3つのみ（`this.a`・`this.b`・`p.c` はコンパイルエラー）"
      ],
      correct: 3,
      explanation: "別パッケージのサブクラス `Child` からは、`private`（`this.a`）とパッケージプライベート（修飾子なしの `this.b`）は参照できません。特に `protected` メンバーは別パッケージのサブクラス内であっても、自クラス型またはそのサブクラス型の参照（`this.c` や `ch.c`）経由でのみアクセスでき、親クラス型の参照 `p.c` 経由でのアクセスはコンパイルエラーになります（`public` の `p.d` は参照可）。そのため `this.b` や `p.c` を含めた選択肢、および同一型引数 `ch.c` を不可とした選択肢は誤りです。"
    },
    {
      id: "sc-java2-bronze-loop-break-continue",
      termId: "variable-scope",
      examCodes: ["java-bronze"],
      domain: "ループ制御・breakとcontinue",
      prompt: "次の二重ループを実行したとき、`sum` の最終値として正しいものはどれか。`int sum = 0; outer: for (int i = 1; i <= 3; i++) { for (int j = 1; j <= 3; j++) { if (j == 2) continue; if (i == 2 && j == 3) break outer; sum += i * 10 + j; } }`",
      choices: [
        "45",
        "109",
        "79",
        "32"
      ],
      correct: 0,
      explanation: "ループを順に追跡すると、`i=1` のとき `j=1` で `sum=11`、`j=2` は内側ループの `continue` でスキップ、`j=3` で `+13` され `sum=24` になります。続く `i=2` のとき `j=1` で `+21` され `sum=45`、`j=2` はスキップ、`j=3` で `break outer;` が実行されて外側ループごと即座に終了するため最終値は `45` です。`109` はラベルなし `break` として `i=3` の `31+33` を加算してしまった誤答、`79` は `j==2` の `continue` を見落として `12+22` を足した誤答、`32` は `i=1, j=3` の加算漏れによる誤答です。"
    },
    {
      id: "sc-java2-bronze-encapsulation-defensive-copy",
      termId: "encapsulation",
      examCodes: ["java-bronze"],
      domain: "カプセル化・getter/setterと防御的コピー",
      prompt: "銀行口座クラス `Account` が `private int balance;` と `private int[] history;` を保持している。ところが外部コードから `int[] h = acc.getHistory(); h[0] = -9999;` とすると内部履歴が書き換わり、`acc.deposit(-500);` で残高が減ってしまう不具合が見つかった。カプセル化の原則に沿った適切な修正方法はどれか。",
      choices: [
        "`history` を `private final int[] history;` に変更すれば配列要素の書き換えも禁止されるため、`getHistory()` はそのまま `return this.history;` とする",
        "`balance` と `history` を `protected` に変更し、呼び出し側のコードレビューで負数や配列変更を行わないよう規約化する",
        "`deposit(int amount)` 内で `amount <= 0` の場合は例外を投げて不正値を拒否し、`getHistory()` では `Arrays.copyOf(this.history, this.history.length)` のように複製を返して内部配列への直接変更を防ぐ",
        "`getHistory()` に `synchronized` を付ければ外部からの配列要素変更を遮断できる"
      ],
      correct: 2,
      explanation: "カプセル化の本質はフィールドを `private` にするだけでなく、不変条件（残高加算は正の値のみ等）をメソッド内で検証し、さらに配列のようなミュータブルな参照型フィールドを外部へ露出しないよう防御的コピー（`Arrays.copyOf` や `clone`）を返すことです。`final` は配列変数自体の再代入を防ぐだけで配列要素 `h[0]` の書き換えは防げません。`protected` 化はむしろ隠蔽を弱め、`synchronized` は排他制御であり参照経由の改ざん防止にはなりません。"
    },

    // =========================================================================
    // 2. Java SE Silver（8問）
    // =========================================================================
    {
      id: "sc-java2-silver-record-compact-ctor",
      termId: "java-record",
      examCodes: ["java-silver"],
      domain: "Record・コンパクトコンストラクタと不変性",
      prompt: "Java の `record` 宣言 `public record Product(String name, int price) { public Product { if (price < 0) throw new IllegalArgumentException(); name = name.trim(); } }` に関する説明として正しいものはどれか。",
      choices: [
        "コンパクトコンストラクタ内ではパラメータ `name` への再代入は反映されず、明示的に `this.name = name.trim();` と書かなければならない",
        "`record` は通常のクラスと同様に別の抽象クラスを `extends` でき、さらに追加の非 `static` インスタンスフィールドも定義できる",
        "コンパクトコンストラクタ末尾でパラメータから `final` フィールドへの代入が自動挿入されるため `name = name.trim();` は有効であり、`this.name = ...` と書くと逆にコンパイルエラーになる。また `record` は暗黙に `final` のため継承できない",
        "`record` は `equals()` と `hashCode()` を自動生成するが、フィールドがすべて `final` になるためインターフェースを `implements` することはできない"
      ],
      correct: 2,
      explanation: "`record` のコンパクトコンストラクタではパラメータを正規化・検証したあと、末尾で暗黙的に `this.name = name; this.price = price;` が実行されるため、`name = name.trim();` でトリム結果が格納されます。逆にコンパクトコンストラクタ内で `this.name` へ直接代入すると二重代入扱いとなりコンパイルエラーになります。また `record` は暗黙に `java.lang.Record` を継承する `final` クラスのため、他クラスの継承・サブクラス化・追加の非 `static` フィールド宣言はできませんが、`static` フィールドやインターフェースの `implements` は可能です。"
    },
    {
      id: "sc-java2-silver-sealed-pattern-switch",
      termId: "java-sealed-class",
      examCodes: ["java-silver", "java-gold"],
      domain: "シールドクラス・パターンマッチングswitch",
      prompt: "`sealed interface Payment permits Card, Bank {}` と `final record Card(int amount) implements Payment {}`、`non-sealed class Bank implements Payment {}` を定義したうえで、次の `switch` 式を書いたところコンパイルエラーになった。`String msg = switch (p) { case Card c when c.amount() > 0 -> \"OK\"; case Bank b -> \"WIRE\"; };` 原因と修正方法として正しいものはどれか。",
      choices: [
        "`when` ガード付きパターンは `amount <= 0` の `Card` を網羅できないため `switch` 式の網羅性チェックに失敗する。ガード付き `case` の後ろに無条件の `case Card c -> \"INVALID\";` を追加すれば `default` なしで網羅できコンパイルが通る",
        "`Bank` が `non-sealed` で宣言されている場合、そのサブクラスが存在し得るため `sealed interface` であっても常に `default` 節が必須になる",
        "無条件の `case Card c -> \"INVALID\";` を `case Card c when c.amount() > 0 -> \"OK\";` より前に追加すれば、順序に関係なく条件付きケースが優先される",
        "`record` は `sealed interface` の `permits` 対象に指定できないため、`Card` を通常クラスへ変更する必要がある"
      ],
      correct: 0,
      explanation: "`switch` 式はすべての入力を網羅（Exhaustiveness）する必要があります。`Card` に対して `when c.amount() > 0` というガード条件しか書いていないと `amount <= 0` のケースが漏れるためコンパイルエラーになります。ガード付きケースの「後ろ」に無条件の `case Card c` を置けば、`Card` と `Bank` の両方を網羅するため `default` なしでコンパイルできます。`non-sealed` クラス `Bank` の全サブクラスは `case Bank b` にマッチするため `default` は不要です。無条件の `case Card c` を先に書くと後続のガード付きケースが到達不能（パターン支配エラー）になり、また `record` は暗黙に `final` のため `permits` 対象として完全に有効です。"
    },
    {
      id: "sc-java2-silver-lambda-effectively-final",
      termId: "lambda-expression",
      examCodes: ["java-silver"],
      domain: "ラムダ式・関数型インターフェースと実質的final",
      prompt: "あるメソッド内で `int count = 0; List<String> items = List.of(\"a\", \"bb\", \"ccc\"); items.forEach(s -> { if (s.length() >= 2) count++; });` と記述したところコンパイルエラーが発生した。原因と適切な修正方法として正しいものはどれか。",
      choices: [
        "`List.forEach` は `Predicate<String>` を受け取るため、戻り値 `boolean` を返さないラムダ式が構文エラーになっている",
        "`List.of(...)` で作成したイミュータブルリストでは `forEach` メソッド自体がサポートされていない",
        "ラムダ式からはクラスのインスタンスフィールドも一切変更できないため、`count` をフィールドへ移動しても同じコンパイルエラーになる",
        "ラムダ式がキャプチャするローカル変数は `final` または実質的 `final` でなければならず `count++` が違反しているため、`long count = items.stream().filter(s -> s.length() >= 2).count();` のように Stream 終端操作で集計する"
      ],
      correct: 3,
      explanation: "Java のラムダ式が外側のローカル変数を参照する場合、その変数は `final` または一度も再代入されない「実質的 `final`（effectively final）」である必要があり、`count++` は再代入にあたるためコンパイルエラーになります。副作用のない `Stream.filter(...).count()`（あるいは参照自体が不変な `AtomicInteger`）へ書き換えるのが定石です。なお `List.forEach` が受け取るのは `Consumer<T>` であり、`List.of()` でも正常に動作します。またインスタンスフィールドや `static` フィールドは実質的 `final` 制約の対象外のためラムダ内から変更自体は可能です。"
    },
    {
      id: "sc-java2-silver-immutable-list-of",
      termId: "java-collections",
      examCodes: ["java-silver"],
      domain: "Collections・イミュータブルコレクション",
      prompt: "次の3つのリスト生成方法 `(A) List<String> a = Arrays.asList(\"x\", \"y\");`、`(B) List<String> b = List.of(\"x\", \"y\");`、`(C) List<String> c = List.of(\"x\", null);` について、要素の置換（`set(0, \"z\")`）・追加（`add(\"w\")`）・`null` 許容の挙動を正しく説明しているものはどれか。",
      choices: [
        "`(A)` と `(B)` はどちらも完全不変リストのため、`a.set(0, \"z\")` も `b.set(0, \"z\")` も `UnsupportedOperationException` になる",
        "`(A)` は固定長のため `a.set(0, \"z\")` は成功するが `a.add(\"w\")` は `UnsupportedOperationException` になり、`(B)` は不変のため `set` も `add` も `UnsupportedOperationException`、`(C)` は生成時点で `NullPointerException` がスローされる",
        "`(A)` の `a.add(\"w\")` は内部配列が自動拡張されて成功し、`(B)` と `(C)` は `null` を含む不変リストを正常に生成できる",
        "`(B)` で `b.add(\"w\")` を呼ぶとコンパイルエラーになり、`(C)` は実行時に `IllegalArgumentException` がスローされる"
      ],
      correct: 1,
      explanation: "`Arrays.asList(...)` は元配列をラップした固定長リストを返すため、`set()` による要素上書きは成功しますがサイズ変更（`add`/`remove`）は `UnsupportedOperationException` を投げます（`null` 要素は許容）。一方 Java 9 以降の `List.of(...)` は変更不可（unmodifiable）リストを返すため `set()` も `add()` も実行時に `UnsupportedOperationException` になり（コンパイルエラーではない）、さらに `null` 要素を禁止しているため `List.of(\"x\", null)` は呼び出し時に即座に `NullPointerException` をスローします。"
    },
    {
      id: "sc-java2-silver-try-with-resources-multicatch",
      termId: "try-with-resources",
      examCodes: ["java-silver", "java-gold"],
      domain: "例外処理・try-with-resourcesとマルチキャッチ",
      prompt: "`AutoCloseable` を実装したリソースを `try (Res r1 = new Res(\"A\"); Res r2 = new Res(\"B\")) { throw new IOException(\"body\"); } catch (IOException | IllegalStateException e) { ... } finally { ... }` で扱うとき、`r2.close()` が `IllegalStateException(\"closeB\")` を投げ、`r1.close()` は正常終了するとする。このときのクローズ順序・例外の扱い・マルチキャッチ規則として正しいものはどれか。",
      choices: [
        "`r2.close()` → `r1.close()` の逆順で `catch` や `finally` より前にクローズされ、`catch` で捕捉される主例外 `e` は `IOException(\"body\")`、`IllegalStateException(\"closeB\")` は `e.getSuppressed()` に抑制例外として格納される。なおマルチキャッチの変数 `e` は暗黙に `final` である",
        "`r1.close()` → `r2.close()` の宣言順でクローズされ、後から発生した `IllegalStateException(\"closeB\")` が主例外 `e` として `IOException(\"body\")` を上書きする",
        "`finally` ブロックの実行後に `r2.close()` → `r1.close()` が呼ばれ、マルチキャッチには `IOException | Exception` のように親子関係のある例外型も並べて記述できる",
        "`r2.close()` が例外を投げた時点で `r1.close()` の呼び出しは中断されて実行されず、リソースリークが発生する"
      ],
      correct: 0,
      explanation: "`try-with-resources` ではリソースは宣言と逆順（`r2` → `r1`）で、`catch` / `finally` よりも先に必ずクローズされます。片方の `close()` が例外を投げても残りのリソース（`r1`）の `close()` は継続実行されます。`try` 本体と `close()` の両方で例外が起きた場合、`try` 本体の例外が主例外となり `close()` 側の例外は `getSuppressed()` に追加されます（従来の `finally` での上書き問題を防ぐ設計）。またマルチキャッチの例外型に継承関係（親子関係）があるとコンパイルエラーになり、パラメータ `e` は暗黙的 `final` のため再代入できません。"
    },
    {
      id: "sc-java2-silver-datetime-immutable-period-duration",
      termId: "java-datetime-api",
      examCodes: ["java-silver", "java-gold"],
      domain: "Date-Time API・不変オブジェクトとPeriod/Duration",
      prompt: "次の Java Date-Time API コードを実行する。`LocalDate d = LocalDate.of(2026, 1, 31); d.plusMonths(1); LocalDate d2 = d.plus(Period.ofMonths(1));` さらに続けて `d.plus(Duration.ofHours(24));` を実行したときの挙動として正しいものはどれか。",
      choices: [
        "`d` は `2026-02-28`、`d2` は `2026-03-28` になり、`d.plus(Duration.ofHours(24))` は1日加算して `2026-03-01` を返す",
        "`d.plus(Period.ofMonths(1))` は2月に31日が存在しないため `DateTimeException` をスローし、`Duration` 加算はコンパイルエラーになる",
        "`LocalDate` は不変のため `d` は `2026-01-31` のまま、`d2` は月末補正されて `2026-02-28` になり、`d.plus(Duration.ofHours(24))` はコンパイルは通るが実行時に `UnsupportedTemporalTypeException` が発生する",
        "`d` は `2026-01-31` のまま、`d2` は3日繰り上がって `2026-03-03` になり、`d.plus(Duration.ofHours(24))` は `2026-02-01` を返す"
      ],
      correct: 2,
      explanation: "`java.time` の日付・時刻クラスはすべてイミュータブルです。`d.plusMonths(1);` の戻り値を受け取っていないため `d` は `2026-01-31` のまま変化しません。`Period.ofMonths(1)` を加算した `d2` は2月の有効な最終日である `2026-02-28` に自動調整されます（例外も3月への繰り上がりも起きません）。また `Duration` は秒・ナノ秒単位の `TemporalAmount` なので `LocalDate.plus(TemporalAmount)` の引数としてコンパイルは通りますが、`LocalDate` は時刻単位を持たないため実行時に `UnsupportedTemporalTypeException` がスローされます。"
    },
    {
      id: "sc-java2-silver-generics-erasure-wildcard",
      termId: "generics",
      examCodes: ["java-silver", "java-gold"],
      domain: "ジェネリクス・ワイルドカードと型消去",
      prompt: "メソッド `void transfer(List<? extends Number> src, List<? super Integer> dst)` の内部に次の4行を記述した。`(1) src.add(10);` `(2) Number n = src.get(0);` `(3) dst.add(10);` `(4) Integer x = dst.get(0);` コンパイルエラーにならず有効な行の組み合わせはどれか。",
      choices: [
        "`(1)` と `(2)` のみ（上限付きワイルドカード `src` は `Integer` を追加でき、`dst` は読み取り専用）",
        "`(2)` と `(3)` のみ（`src` からの `Number` 読み取りと `dst` への `Integer` 書き込みのみ許可される）",
        "`(1)` `(2)` `(3)` `(4)` の4行すべて（`Integer` は `Number` のサブクラスなので相互変換できる）",
        "`(2)` と `(4)` のみ（ワイルドカード付きリストはいずれも `add()` が禁止される）"
      ],
      correct: 1,
      explanation: "ジェネリクスの PECS 原則（Producer Extends, Consumer Super）により、`List<? extends Number> src` の実体は `List<Double>` かもしれないため `src.add(10)`（`null` 以外の追加）は型安全を保てずコンパイルエラー（`(1)` 不可）になりますが、要素の読み取りは必ず `Number` として受け取れるため `(2)` は有効です。逆に `List<? super Integer> dst` は `List<Integer>`・`List<Number>`・`List<Object>` のいずれかなので `Integer` の追加 `(3)` は安全にコンパイルできますが、読み取り時に保証される型は `Object` のみのため `Integer` へ代入する `(4)` はコンパイルエラーになります。"
    },
    {
      id: "sc-java2-silver-polymorphism-dispatch",
      termId: "polymorphism",
      examCodes: ["java-silver", "java-bronze"],
      domain: "ポリモーフィズム・動的バインディングと隠蔽",
      prompt: "次のクラス定義において `Parent ref = new Child(); System.out.println(ref.tag + \",\" + ref.kind() + \",\" + ref.greet());` を実行したときの出力はどれか。`class Parent { String tag = \"P\"; static String kind() { return \"SP\"; } String greet() { return \"GP:\" + tag; } }` `class Child extends Parent { String tag = \"C\"; static String kind() { return \"SC\"; } @Override String greet() { return \"GC:\" + tag; } }`",
      choices: [
        "C,SC,GC:C",
        "P,SP,GP:P",
        "C,SP,GC:P",
        "P,SP,GC:C"
      ],
      correct: 3,
      explanation: "Java ではフィールドアクセス（`ref.tag`）と `static` メソッド呼び出し（`ref.kind()`）はオーバーライドではなく「隠蔽（hiding）」にあたり、実行時の実体ではなくコンパイル時の参照変数の型（`Parent`）で解決されるため、それぞれ `\"P\"` と `\"SP\"` になります。一方、インスタンスメソッド（`ref.greet()`）は動的バインディング（ポリモーフィズム）により実体クラス `Child` の実装が呼び出され、そのメソッド内の `tag` は `Child` のフィールド `\"C\"` を参照するため `\"GC:C\"` となります。よって出力は `P,SP,GC:C` です。"
    },

    // =========================================================================
    // 3. Java SE Gold（8問）
    // =========================================================================
    {
      id: "sc-java2-gold-stream-parallel-stateful",
      termId: "java-stream-api",
      examCodes: ["java-gold", "java-silver"],
      domain: "Stream API・並列ストリームと遅延評価",
      prompt: "開発者が次のコードを書いた。`(A) List<String> out = new ArrayList<>(); List.of(\"a\",\"bb\",\"ccc\",\"dddd\").parallelStream().filter(s -> s.length() >= 2).map(String::toUpperCase).forEach(out::add);` また別箇所で `(B) Stream.of(1, 2, 3).peek(System.out::println);` と書いたが何も出力されなかった。両方の原因と正しい修正はどれか。",
      choices: [
        "`(A)` は `parallelStream()` 内で `forEach` を使うと常に `ConcurrentModificationException` になる仕様であり、`(B)` は `peek` がデバッグ専用で標準出力を抑制するためである",
        "`(A)` は `ArrayList` の初期容量不足が原因なので `new ArrayList<>(100)` にすればスレッド安全になり、`(B)` は `Stream.of` が空ストリームを返しているためである",
        "`(A)` は `forEachOrdered(out::add)` へ変えるだけで外部 `ArrayList` のスレッド競合とデータ破損を完全に解消でき、`(B)` は `peek` の後に `map` をつなげば実行される",
        "`(A)` は非スレッド安全な外部 `ArrayList` へ並列に副作用書き込みを行うステートフル処理のため要素欠損や破損の競合が起きる。`.toList()` や `.collect(Collectors.toList())` 等の安全な集約へ変更すべきである。また `(B)` は中間操作の遅延評価により終端操作が呼ばれるまで一切実行されないためである"
      ],
      correct: 3,
      explanation: "`parallelStream()` で非スレッド安全な外部コレクション（`ArrayList`）へ `forEach(out::add)` で直接書き込むと、複数スレッドの競合により要素欠損や内部配列破損（`ArrayIndexOutOfBoundsException` 等）を引き起こします。`collect(Collectors.toList())` や `.toList()`、並列グルーピングなら `Collectors.groupingByConcurrent` などのステートレスな終端集約を使うのが正解です。また `peek` や `map` は中間操作であり遅延評価されるため、終端操作（`count()` や `forEach()` 等）を呼ばない限り1要素も処理されません。初期容量拡張では同期は保証されず、`forEachOrdered` も順序を保つ代わりに並列性能を大きく損なううえ非スレッド安全コレクションへの外部副作用自体は推奨されません。"
    },
    {
      id: "sc-java2-gold-virtual-threads-pinning",
      termId: "java-virtual-threads",
      examCodes: ["java-gold"],
      domain: "並行処理・仮想スレッドとPinning",
      prompt: "Java 21 で多数の外部 API・DB 問い合わせを同時処理するため、`Executors.newFixedThreadPool(200)` から `Executors.newVirtualThreadPerTaskExecutor()` へ移行した。しかし高負荷時にスループットが急落し、`-Djdk.tracePinnedThreads=full` を付けて計測したところ、ブロッキング I/O を囲む `synchronized` ブロックが多数記録された。原因と Java 21 における最も適切な対策はどれか。",
      choices: [
        "仮想スレッドは I/O 待機中にキャリアスレッドからアンマウントできない仕様のため、`newFixedThreadPool(10000)` のプラットフォームスレッドプールへ戻す必要がある",
        "Java 21 の仮想スレッドが `synchronized` ブロック内でブロッキング I/O を実行するとキャリア（プラットフォーム）スレッドに固定（Pinning）され、他の仮想スレッドが実行できなくなるため、該当箇所を `ReentrantLock` へ置き換えてアンマウント可能にする",
        "`Executors.newVirtualThreadPerTaskExecutor()` はスレッドをプールしないためメモリ枯渇が原因であり、固定数 16 の仮想スレッドプールを自作して再利用すべきである",
        "ブロッキング I/O 呼び出しの直前で `Thread.yield()` を呼べば `synchronized` ブロック内でも Pinning が解除される"
      ],
      correct: 1,
      explanation: "仮想スレッドの利点はブロッキング I/O 発生時にキャリアスレッドから自動アンマウントして別の仮想スレッドへ CPU を譲れる点にあります。しかし Java 21 では `synchronized` ブロックやネイティブフレーム内でのブロッキング処理により仮想スレッドがキャリアスレッドに固定される「Pinning」が発生し、ForkJoinPool のキャリアスレッドが枯渇します。対策は長時間ブロッキングを伴う `synchronized` を `java.util.concurrent.locks.ReentrantLock` に置き換えることです。なお仮想スレッドは極めて軽量なためプール再利用はアンチパターン（同時実行数制限が必要なら `Semaphore` を使用）であり、`Thread.yield()` でも `synchronized` 内の Pinning は解消されません。"
    },
    {
      id: "sc-java2-gold-concurrenthashmap-volatile",
      termId: "concurrent-hashmap",
      examCodes: ["java-gold"],
      domain: "並行コレクション・アトミック操作とvolatile",
      prompt: "8スレッドが共有 `ConcurrentHashMap<String, Integer> map` に対して `Integer cur = map.get(k); map.put(k, cur == null ? 1 : cur + 1);` を合計 10,000 回実行し、終了制御に `volatile boolean running = true;` を使用した。ところが最終カウントが毎回 10,000 を下回った。原因と適切な修正方法はどれか。",
      choices: [
        "`ConcurrentHashMap` の単一メソッド呼び出しはスレッド安全だが、`get` → 加算 → `put` という複合操作（check-then-act）はアトミックではないため更新ロストが起きる。`map.merge(k, 1, Integer::sum)` や `map.compute(...)`（または値に `LongAdder`/`AtomicInteger`）へ置き換える",
        "`ConcurrentHashMap` は読み取りのみスレッド安全で書き込みは同期されないため、`Collections.synchronizedMap(new HashMap<>())` に変えるだけで `get` + `put` の複合更新が自動的にアトミックになる",
        "`map` 変数に `volatile` を付与すれば、`get` → `+ 1` → `put` の一連の処理がロックフリーでアトミックに実行される",
        "`ConcurrentHashMap` は `null` キー・`null` 値を許容する設計のため、他スレッドが一時的に `null` を書き込んでカウントが消えている"
      ],
      correct: 0,
      explanation: "`ConcurrentHashMap` は個々の `get()` や `put()` のスレッド安全性を保証しますが、`get` で古い値を読んで計算し `put` で書き戻す複合操作の間には他スレッドが割り込めるため更新ロストが発生します。`merge(k, 1, Integer::sum)` や `compute(...)` のようにキー単位でアトミックに実行される複合メソッドを使うのが正解です。`Collections.synchronizedMap` でも単一メソッドごとにロックが解放されるため外部同期なしでは同じ複合競合が起きます。また `volatile` は可視性（happens-before）を保証しますが複合演算のアトミック性は保証しません。なお `ConcurrentHashMap` は `null` キー・`null` 値をどちらも禁止（`NullPointerException`）しています。"
    },
    {
      id: "sc-java2-gold-nio2-path-files-walk",
      termId: "java-nio2",
      examCodes: ["java-gold"],
      domain: "NIO.2・Path操作とFiles.walk",
      prompt: "Unix 環境で `Path p1 = Path.of(\"/app/logs/../config/db.yml\");`、`Path p2 = Path.of(\"/app/data/out.csv\");` と定義した。`(1) p1.resolve(p2)`、`(2) p1.normalize().relativize(p2)` の戻り値と、`(3) Files.walk(Path.of(\"/app\"))` の利用上の注意点として正しい組み合わせはどれか。",
      choices: [
        "`(1)` `/app/logs/../config/db.yml/app/data/out.csv`、`(2)` `../data/out.csv`、`(3)` `Stream<Path>` はメモリ内コレクションと同じなのでクローズ不要",
        "`(1)` `/app/data/out.csv`、`(2)` `../data/out.csv`、`(3)` `Files.walk` はシンボリックリンクをデフォルトで無限に辿る",
        "`(1)` `/app/data/out.csv`（引数が絶対パスのため `p2` がそのまま返る）、`(2)` `../../data/out.csv`（`normalize()` 後の `/app/config/db.yml` を起点に相対化される）、`(3)` `Files.walk` が返す `Stream<Path>` は OS のディレクトリハンドルを保持するため `try-with-resources` でクローズすべきである",
        "`(1)` は `IllegalArgumentException` をスロー、`(2)` `../../data/out.csv`、`(3)` `Files.walk` はファイル一覧を即時 `List` 化して返すため遅延評価されない"
      ],
      correct: 2,
      explanation: "`Path.resolve(other)` は引数 `other` が絶対パスの場合、レシーバを無視して `other` をそのまま返すため `(1)` は `/app/data/out.csv` です。`p1.normalize()` は `/app/config/db.yml` となり、`relativize(p2)` はファイルシステムの実在を確認せず全要素をディレクトリ階層とみなして計算するため、`db.yml` と `config` の2階層上がって `../../data/out.csv` になります（`../data/out.csv` ではない点に注意）。また `Files.walk` は遅延評価の `Stream<Path>` を返し内部で OS のディレクトリリソースを開くため、必ず `try-with-resources` でクローズする必要があります（シンボリックリンクはデフォルトでは辿りません）。"
    },
    {
      id: "sc-java2-gold-jdbc-transaction-prepared",
      termId: "jdbc",
      examCodes: ["java-gold"],
      domain: "JDBC・トランザクション制御とPreparedStatement",
      prompt: "コネクションプールから取得した `Connection conn` で `conn.setAutoCommit(false);` を設定し、`PreparedStatement` で出金 `UPDATE` と入金 `UPDATE` を実行する振込処理がある。入金 `UPDATE` で `SQLException` が発生したとき、`catch` でログ出力だけして `try-with-resources` を抜ける実装の問題点と、`PreparedStatement` 利用時の正しい規約はどれか。",
      choices: [
        "`autoCommit(false)` のまま `conn.close()` を呼べば JDBC 仕様上すべてのドライバ・プール実装で自動ロールバックが保証されるため、明示的な `rollback()` は不要である",
        "`PreparedStatement` のバインド変数 `?` のインデックスは配列と同様に 0 始まり（`setLong(0, id)`）で指定し、`SQLException` 時は `conn.commit()` で整合性を確定する",
        "`PreparedStatement` はテーブル名や列名も `?` でバインドできるため、すべての SQL 句を単一プレースホルダへ置き換えるべきである",
        "例外時に `conn.rollback()` を明示実行しないとコネクションプール返却時に未完了トランザクションやロックが残存し不整合を招く恐れがあるため、`catch` で必ず `conn.rollback()`（部分取消なら `Savepoint` 指定）を呼び、正常完了時のみ `conn.commit()` する。また `PreparedStatement` のパラメータ位置は 1 始まりで指定する"
      ],
      correct: 3,
      explanation: "JDBC 仕様では未コミット状態での `close()` 時の挙動はドライバ依存であり、特にコネクションプールでは物理切断されず再利用されるため、例外発生時には `catch` 内で明示的に `conn.rollback()`（または `rollback(savepoint)`）を実行して原子性を担保することが必須です。また `PreparedStatement` のプレースホルダ `?` は SQL インジェクション防止のためリテラル値に対して使い、インデックスは 1 始まり（`setBigDecimal(1, amount)` 等）で指定します。なおテーブル名・列名は `?` でバインドできません。"
    },
    {
      id: "sc-java2-gold-localization-resourcebundle",
      termId: "java-resource-bundle",
      examCodes: ["java-gold"],
      domain: "ローカライゼーション・ResourceBundle検索階層",
      prompt: "JVM のデフォルトロケールが `en_US` の環境で、クラスパス上に次の3つのプロパティファイルのみが存在する。`Msg.properties`（`title=Base`, `btn=OK`）、`Msg_en.properties`（`title=English`, `hint=Help`）、`Msg_fr.properties`（`title=Bonjour`）。ここで `ResourceBundle rb = ResourceBundle.getBundle(\"Msg\", Locale.of(\"fr\", \"CA\"));` を取得し、`title`・`btn`・`hint` を `rb.getString(...)` で順に読み出した結果はどれか。",
      choices: [
        "`title` は \"Bonjour\"、`btn` は \"OK\"、`hint` は \"Help\"（見つからないキーはデフォルトロケールの `Msg_en` へフォールバックする）",
        "`title` は \"Bonjour\"、`btn` は \"OK\"、`hint` の取得時に `MissingResourceException` がスローされる",
        "`Msg_fr_CA.properties` が存在しないため、`getBundle` 呼び出し時点でデフォルトロケールの `Msg_en` が選ばれ、`title` は \"English\" になる",
        "`Msg_fr.properties` 単体しか読み込まれないため、`btn` の取得時点で `MissingResourceException` がスローされる"
      ],
      correct: 1,
      explanation: "`ResourceBundle.getBundle(\"Msg\", fr_CA)` は `Msg_fr_CA` → `Msg_fr` の順に検索して `Msg_fr.properties` を発見します。要求ロケール側のバンドルが見つかった場合、親階層は `Msg_fr` → `Msg`（ベースバンドル）のみで構成され、デフォルトロケールの `Msg_en` は親階層に一切含まれません。そのため `title` は `Msg_fr` から `\"Bonjour\"`、`btn` は親の `Msg` から `\"OK\"` が取得されますが、`Msg_en` にしか存在しない `hint` は見つからず `MissingResourceException` がスローされます。"
    },
    {
      id: "sc-java2-gold-jpms-requires-transitive",
      termId: "java-module-system",
      examCodes: ["java-gold"],
      domain: "JPMSモジュール・exportsとrequires transitive",
      prompt: "JPMS で3つのモジュールを構成した。`mod.model` は `exports com.ex.model;`（`Order` クラスを含む）。`mod.service` は `requires mod.model;` と `exports com.ex.service;` を宣言し、`OrderService` に `public Order find(long id)` を公開している。`mod.app` が `requires mod.service;` のみを宣言し `Order o = service.find(1L);`（または `var o = service.find(1L); o.getTotal();`）を記述したときの挙動と適切なライブラリ設計修正はどれか。",
      choices: [
        "`var o = service.find(1L);` を使えば `Order` 型を明示しないため `o.getTotal()` も正常にコンパイル・実行できる",
        "`mod.service` の `module-info.java` に `opens com.ex.model;` を追加すれば `mod.app` からコンパイル時に `Order` へアクセスできる",
        "`mod.app` は `mod.model` を読み取れないため `Order` の型参照も `o.getTotal()` もコンパイルエラーになる。公開 API の戻り値・引数に依存モジュールの型を露出する `mod.service` では `requires transitive mod.model;` を宣言して暗黙的可読性を付与するのが適切である",
        "`mod.model` が `exports com.ex.model;` を宣言しているため、`requires` がなくてもモジュールパス上の全モジュールから自動的にアクセス可能である"
      ],
      correct: 2,
      explanation: "JPMS では可読性（readability）はデフォルトで推移的ではないため、`mod.app` が `requires mod.service;` だけを書いた状態では `mod.model` の型 `Order` にアクセスできず、`var` を使っても `o.getTotal()` 呼び出しでコンパイルエラーになります。公開メソッドのシグネチャに依存モジュールの型を露出する場合、`mod.service` で `requires transitive mod.model;` を宣言すれば、`mod.service` を要求する全モジュールが自動的に `mod.model` も読み取れるようになります。なお `opens` は実行時のリフレクションアクセス許可でありコンパイル時可視性とは別物です。"
    },
    {
      id: "sc-java2-gold-serialization-reflection",
      termId: "java-serialization",
      examCodes: ["java-gold"],
      domain: "シリアライズ・transientとデシリアライズ挙動",
      prompt: "非シリアライズ親クラス `class Entity { int base = 10; Entity() { base = 20; } }` と、子クラス `class Session extends Entity implements Serializable { private static final long serialVersionUID = 1L; String user = \"alice\"; transient String token = \"secret\"; static int count = 5; Session() { user = \"bob\"; token = \"init\"; count = 9; } }` がある。`base=99, user=\"carol\", token=\"xyz\"` に設定したインスタンスを直列化し、別 JVM（`Session.count` が `100` の状態）で `ObjectInputStream.readObject()` により復元した直後の `base`, `user`, `token`, `count` の値はどれか。",
      choices: [
        "`base=20, user=\"carol\", token=null, count=100`",
        "`base=99, user=\"carol\", token=\"secret\", count=9`",
        "`base=20, user=\"bob\", token=\"init\", count=9`",
        "`base=0, user=\"carol\", token=null, count=5`"
      ],
      correct: 0,
      explanation: "Java の標準デシリアライズでは、`Serializable` を実装する `Session` 自身のコンストラクタおよびフィールド初期化子は実行されません。代わりに、継承階層上で最も近い非 `Serializable` 親クラス（`Entity`）の引数なしコンストラクタが実行されるため `base` は `20` になります（もし `Entity` にアクセス可能な引数なしコンストラクタがなければ実行時に `InvalidClassException`）。`user` はストリームから `\"carol\"` が復元され、`transient` の `token` は直列化対象外かつ初期化子も走らないため参照型の既定値 `null` になります。また `static` フィールド `count` はクラスに属し直列化されないため復元先 JVM の現在値 `100` が維持されます。"
    },

    // =========================================================================
    // 4. Python 3 エンジニア認定基礎試験（6問）
    // =========================================================================
    {
      id: "sc-py2-basic-mutable-default-arg",
      termId: "immutability",
      examCodes: ["python-basic", "pcep"],
      domain: "関数定義・ミュータブルなデフォルト引数",
      prompt: "次の Python コードを実行したときの `a`, `b`, `c` の値と、意図した通り呼び出しごとに空リストを得るための正しい修正方法はどれか。`def add_tag(tag, tags=[]): tags.append(tag); return tags` に対し `a = add_tag(\"py\"); b = add_tag(\"ml\"); c = add_tag(\"sql\", [])` を実行する。",
      choices: [
        "`a` は `['py']`、`b` は `['ml']`、`c` は `['sql']` になり、修正は不要である",
        "`a` と `b` はどちらも同一リスト `['py', 'ml']`、`c` は `['sql']` になる。デフォルト引数は `def` 実行時に1度だけ評価されるため、`def add_tag(tag, tags=None):` とし `if tags is None: tags = []` に修正すべきである",
        "`a` は `['py']`、`b` は `['py', 'ml']`、`c` は `['py', 'ml', 'sql']` になる。修正には引数に `list()` を指定して `def add_tag(tag, tags=list()):` と書けばよい",
        "ミュータブルなリストをデフォルト引数に指定すると `def` 実行時に `ValueError` が送出されるため、タプル `tags=()` を渡して `tags.append(tag)` を呼ぶ"
      ],
      correct: 1,
      explanation: "Python のデフォルト引数式は関数の呼び出しごとではなく、`def` 文が評価されて関数オブジェクトが生成される際に1度だけ評価・保持されます。そのため `tags=[]` を省略して呼んだ `a` と `b` は同一リストオブジェクトを共有し、結果として `a` も `b` も `['py', 'ml']` になります（明示的に新しい `[]` を渡した `c` だけは独立して `['sql']`）。`tags=list()` と書いても `def` 時に1度評価される点は同じで解決せず、タプルには `append` メソッドがありません。慣用的な修正は `tags=None` を既定値にして関数内で `if tags is None: tags = []` と生成することです。"
    },
    {
      id: "sc-py2-basic-shallow-vs-deep-copy",
      termId: "pass-by-value-reference",
      examCodes: ["python-basic", "pcep"],
      domain: "オブジェクト参照・浅いコピーと深いコピー",
      prompt: "次の Python コードを実行したとき、`orig` の最終的な値はどれか。`import copy; orig = [[1, 2], [3, 4]]; s_copy = orig[:]; d_copy = copy.deepcopy(orig); s_copy[0].append(99); s_copy.append([5, 6]); d_copy[1][0] = 0`",
      choices: [
        "`[[1, 2], [3, 4]]`（スライス `[:]` も完全な複製を作るため `orig` は一切変化しない）",
        "`[[1, 2, 99], [3, 4], [5, 6]]`（`s_copy` に対する全操作が `orig` に反映される）",
        "`[[1, 2, 99], [3, 4]]`（浅いコピー `s_copy` は外側のリストのみ別オブジェクトだが、内側のリスト参照は `orig` と共有するため `s_copy[0].append(99)` だけ影響する）",
        "`[[1, 2, 99], [0, 4]]`（`deepcopy` は1階層目のみ複製するため2階層目の変更が `orig` に影響する）"
      ],
      correct: 2,
      explanation: "スライス `orig[:]`（および `orig.copy()`・`list(orig)`）は「浅いコピー（shallow copy）」であり、外側のリスト自体は新しく作られるため `s_copy.append([5, 6])` は `orig` に影響しません。しかし要素として格納されている内側リスト `[1, 2]` の参照は共有されるため、`s_copy[0].append(99)` は `orig[0]` も書き換えます。一方 `copy.deepcopy(orig)` はネストされた内側オブジェクトまで再帰的に複製するため、`d_copy[1][0] = 0` は `orig` に影響せず、最終的な `orig` は `[[1, 2, 99], [3, 4]]` になります。"
    },
    {
      id: "sc-py2-basic-dict-get-setdefault-hashable",
      termId: "python-dict",
      examCodes: ["python-basic", "pcep"],
      domain: "辞書操作・get/setdefaultとハッシュ可能性",
      prompt: "次の Python コードを実行する。`d = {\"a\": [1]}; v1 = d.get(\"b\", []); v1.append(2); v2 = d.setdefault(\"c\", []); v2.append(3)` さらに続けて `d[(1, 2)] = \"ok\"` と `d[[1, 2]] = \"ng\"` を試したときの挙動として正しいものはどれか。",
      choices: [
        "`d` には `\"b\"` は登録されず `d[\"c\"]` は `[3]` になる。またタプルキー `d[(1, 2)]` は成功するが、リストキー `d[[1, 2]]` はミュータブルでハッシュ不可のため `TypeError` が送出される",
        "`d.get(\"b\", [])` も `d.setdefault(\"c\", [])` も存在しないキーを自動で辞書へ登録するため、`d` は `{\"a\": [1], \"b\": [2], \"c\": [3]}` になる",
        "`d.setdefault(\"c\", [])` は既定値のコピーを返すため `v2.append(3)` は `d[\"c\"]` に反映されず `d[\"c\"] == []` のままである",
        "タプルキー `d[(1, 2)]` もリストキー `d[[1, 2]]` もシーケンス型のためどちらも `KeyError` になる"
      ],
      correct: 0,
      explanation: "`dict.get(key, default)` はキーが存在しない場合に既定値を返すだけで辞書へ挿入しないため、`v1.append(2)` をしても `\"b\"` は `d` に含まれません。一方 `dict.setdefault(key, default)` はキー不在時に `d[\"c\"] = []` を登録したうえでそのリストオブジェクト参照を返すため、`v2.append(3)` により `d[\"c\"]` は `[3]` になります。辞書のキーはハッシュ可能（不変）である必要があり、不変要素からなるタプル `(1, 2)` はキーにできますが、ミュータブルなリスト `[1, 2]` は `TypeError: unhashable type: 'list'`（`KeyError` ではない）になります。"
    },
    {
      id: "sc-py2-basic-collections-counter-defaultdict",
      termId: "python-collections",
      examCodes: ["python-basic"],
      domain: "標準ライブラリ・collectionsの挙動差",
      prompt: "部署別の社員一覧を `dd = defaultdict(list)` で管理し `dd[\"sales\"].append(\"u1\")` と登録した後、人事部の存在確認のつもりで `if dd[\"hr\"]:` と記述したところ、その直後の `len(dd)` が `2` に増えていた。一方、`cnt = Counter([\"ERR\", \"OK\", \"ERR\"])` に対して `cnt[\"WARN\"]` を参照しても `len(cnt)` は増えなかった。この挙動差の原因と安全な存在確認方法はどれか。",
      choices: [
        "`defaultdict` は参照時にキーを挿入しないが、`if` 文で真偽値評価したときだけ特殊メソッド `__bool__` が空リストを登録するため、`bool(dd[\"hr\"])` を避ければよい",
        "`Counter` は存在しないキーを参照すると `KeyError` を抑制するためにキーを `0` で自動登録する仕様だが、`len(cnt)` だけは値が `0` のキーを除外して数えている",
        "`defaultdict` と `Counter` は同じ動作であり、`len(dd)` が `2` になったのは `\"sales\"` の値がリスト要素を含めてカウントされたからである",
        "`defaultdict` は `[]` で存在しないキーを参照すると `__missing__` がファクトリ `list()` を呼び出して `\"hr\": []` を辞書へ実際に挿入するため `len(dd)` が増える。存在確認には `\"hr\" in dd` または `dd.get(\"hr\")` を使うべきであり、対して `Counter` は存在しないキー参照時に辞書へ挿入せず `0` を返す"
      ],
      correct: 3,
      explanation: "`collections.defaultdict` は `dd[key]` で未登録キーにアクセスした瞬間（読み取りだけのつもりでも）`__missing__` が発動し、`default_factory()` の結果を辞書へ登録してしまうため、`if dd[\"hr\"]:` だけで空リストのエントリが増えてしまいます。副作用なく存在確認するには `\"hr\" in dd` や `dd.get(\"hr\")` を用います。一方 `collections.Counter` の `__missing__` はキーを辞書に挿入せずに単に `0` を返す設計のため、`cnt[\"WARN\"]` を参照しても `len(cnt)` は増えません。"
    },
    {
      id: "sc-py2-basic-pathlib-encoding",
      termId: "python-pathlib",
      examCodes: ["python-basic"],
      domain: "ファイル操作・pathlibと文字エンコーディング",
      prompt: "Linux 環境で作成した Python スクリプトを Windows 環境で実行したところ、UTF-8 形式の日本語 CSV を `p = Path(\"data\") / \"logs\" / \"report.csv\"; text = p.read_text()` で読み込む行で `UnicodeDecodeError` が発生した。また同時に、拡張子を除いたファイル名 `\"report\"` の取得と、親ディレクトリが未作成でもエラーにならない安全なディレクトリ作成を行いたい。正しい記述の組み合わせはどれか。",
      choices: [
        "`p.read_text()` は OS に依存せず常に UTF-8 を使うため原因は改行コードであり、`p.name` で拡張子なし名を取得し `p.parent.mkdir()` を呼ぶ",
        "`p.read_text(encoding=\"cp932\")` とすれば全 OS で UTF-8 ファイルを読み込め、`p.suffix` で `\"report\"` を取得できる",
        "`p.read_text(encoding=\"utf-8\")` と明示して OS 既定ロケール（Windows の CP932 等）依存を防ぎ、拡張子なしファイル名は `p.stem` で取得し、親ディレクトリ作成は `p.parent.mkdir(parents=True, exist_ok=True)` とする",
        "`Path` の `/` 演算子は Windows でバックスラッシュへ変換されずエラーになるため `os.path.join` のみを使い、`p.read_bytes()` をそのまま文字列メソッドで処理する"
      ],
      correct: 2,
      explanation: "`Path.read_text()` や `open()` で `encoding` を省略すると実行環境のロケール既定エンコーディング（Windows の日本語環境では CP932 等）が使われるため、UTF-8 ファイルを確実に扱うには `encoding=\"utf-8\"` の明示が必須です。`pathlib.Path` は `/` 演算子で OS に応じたパス区切りを自動処理し、拡張子を除いたベース名は `p.stem`（`p.name` は `\"report.csv\"`、`p.suffix` は `\".csv\"`）、中間階層を含め既存でもエラーにしない作成は `p.parent.mkdir(parents=True, exist_ok=True)` が定石です。"
    },
    {
      id: "sc-py2-basic-try-except-else-finally",
      termId: "exception-handling",
      examCodes: ["python-basic", "pcep"],
      domain: "例外処理・try/except/else/finallyの実行順序",
      prompt: "次の Python 関数について `calc(2)` と `calc(0)` の戻り値の組み合わせとして正しいものはどれか。`def calc(x): log = []; try: res = 10 // x except ZeroDivisionError: log.append(\"E\"); return (\"err\", log) else: log.append(\"S\"); return (res, log) finally: log.append(\"F\")`",
      choices: [
        "`calc(2)` は `(5, ['S'])`、`calc(0)` は `('err', ['E'])`（`return` 実行後に `finally` はスキップされる）",
        "`calc(2)` は `(5, ['S', 'F'])`、`calc(0)` は `('err', ['E', 'F'])`（`else` は例外非発生時のみ実行され、`finally` は `return` 確定前にも必ず実行されて `log` に `'F'` を追加する）",
        "`calc(2)` は `(5, ['S', 'F'])`、`calc(0)` は `('err', ['E', 'S', 'F'])`（`else` は `except` 処理後にも実行される）",
        "`try` ブロック内で `else` と `finally` を同時に記述すると `SyntaxError` になる"
      ],
      correct: 1,
      explanation: "Python の `try / except / else / finally` はすべて併用可能であり、`else` ブロックは `try` 内で例外が発生しなかった場合にのみ実行されます。さらに `except` や `else` で `return` に到達しても、呼び出し元へ制御を返す直前に必ず `finally` ブロックが実行されます。戻り値のタプルはミュータブルなリスト `log` への参照を保持しているため、`finally` の `log.append(\"F\")` が反映され、`calc(2)` は `(5, ['S', 'F'])`、`calc(0)` は `('err', ['E', 'F'])` になります。"
    },

    // =========================================================================
    // 5. PCEP（6問）
    // =========================================================================
    {
      id: "sc-py2-pcep-slicing-negative-step",
      termId: "python-slicing",
      examCodes: ["pcep", "python-basic"],
      domain: "シーケンス・スライスと負のステップ",
      prompt: "`nums = [10, 20, 30, 40, 50, 60]` に対して、`a = nums[-2:1:-1]`、`b = nums[1:4:-1]`、`c = nums[10:20]` を順に評価したときの結果として正しいものはどれか。",
      choices: [
        "`a = [50, 40, 30, 20]`、`b = [40, 30, 20]`、`c` は範囲外のため `IndexError` が発生する",
        "`a = [50, 40, 30]`、`b = [20, 30, 40]`、`c = []`",
        "`a = [60, 50, 40, 30]`、`b = []`、`c` は `IndexError` が発生する",
        "`a = [50, 40, 30]`、`b = []`、`c = []`（スライスは終端を含まず、方向不一致や範囲外でも `IndexError` にならず空リストを返す）"
      ],
      correct: 3,
      explanation: "`nums[-2]` はインデックス `4`（値 `50`）を指し、ステップ `-1` でインデックス `1`（終端・含まない）の手前まで逆順に辿るため、インデックス `4, 3, 2` の `[50, 40, 30]` になります。`nums[1:4:-1]` は開始 `1` から負方向へ進んでも `4` に到達しないため空リスト `[]` を返します。また単一要素参照 `nums[10]` は `IndexError` になりますが、スライス `nums[10:20]` は範囲外インデックスを安全に切り詰めて `[]` を返します。"
    },
    {
      id: "sc-py2-pcep-legb-global-nonlocal",
      termId: "python-legb-namespace",
      examCodes: ["pcep", "python-basic"],
      domain: "スコープ・LEGB規則とglobal/nonlocal",
      prompt: "次の Python コードを実行したときの結果と、仮に `nonlocal x` の行を削除した場合・`global x` へ変えた場合の違いとして正しいものはどれか。`x = 10` の下で `def outer(): x = 20; def inner(): nonlocal x; x += 5; inner(); return x` を定義し、`res = outer()` を実行する。",
      choices: [
        "`res` は `25`、モジュール変数 `x` は `10` のままになる。`nonlocal x` を削除すると `inner` 内で代入先 `x` がローカル扱いになり `UnboundLocalError` が発生し、`global x` へ変えるとモジュール変数 `x` が `15` になり `res` は `20` になる",
        "`res` は `25`、モジュール変数 `x` も連動して `15` に変わる。`nonlocal x` を削除しても LEGB の Enclosing 規則により自動で `outer` の `x` が `25` に更新される",
        "`nonlocal x` はモジュールレベルの変数 `x` を参照する宣言のため、`res` は `20`、モジュール変数 `x` が `15` になる",
        "`inner()` 内で `x += 5` を実行しても `int` はイミュータブルのため `nonlocal x` の有無にかかわらず `res` は常に `20` になる"
      ],
      correct: 0,
      explanation: "LEGB 規則では外側の変数を「参照」するだけなら宣言不要ですが、関数内で変数へ再束縛（`x += 5` を含む代入）を行うと Python はコンパイル時にその変数をローカル変数とみなします。そのため `nonlocal x` を省くと未束縛のローカル変数参照となり `UnboundLocalError` が発生します。`nonlocal x` は直近のエンクロージングスコープ（`outer` の `x = 20`）への再束縛を許可するため `res` は `25`（グローバル `x` は `10` のまま）になり、`global x` にするとグローバル `x` が `15` に書き換わって `outer` の `x` は `20` のままになります。"
    },
    {
      id: "sc-py2-pcep-truthiness-short-circuit",
      termId: "variable",
      examCodes: ["pcep", "python-basic"],
      domain: "演算子・真偽値評価と短絡評価",
      prompt: "次の Python 式を評価したときの `a`, `b`, `c` の値として正しいものはどれか。`a = [] or \"fallback\" or 0`、`b = \"ok\" and 0 and \"never\"`、`c = \"\" or [0]`",
      choices: [
        "`a = True`、`b = False`、`c = False`（`and`/`or` は常に `bool` 型を返し、`[0]` は要素が `0` のため偽と評価される）",
        "`a = \"fallback\"`、`b = 0`、`c = [0]`（`and`/`or` は真偽判定を確定させたオペランド自体を返し、空でないリスト `[0]` は真と評価される）",
        "`a = \"fallback\"`、`b = \"never\"`、`c = [0]`（`and` は常に最右辺のオペランドを返す）",
        "`a = []`、`b = \"ok\"`、`c = \"\"`（`and`/`or` は常に最初のオペランドを返す）"
      ],
      correct: 1,
      explanation: "Python の論理演算子 `or` と `and` は `bool` 値へ変換せず、短絡評価によって結果が確定したオペランドそのものを返します。`or` は左から評価して最初の真（truthy）な値（すべて偽なら最後の値）を返すため、`a` は空リスト `[]`（偽）の次にある `\"fallback\"` になります。`and` は最初の偽（falsy）な値（すべて真なら最後の値）を返すため、`b` は `0` で短絡終了して `0` になります。また `[0]` は要素数が 1 の非空リストなので中身の値にかかわらず真（truthy）となり、`c` は `[0]` です。"
    },
    {
      id: "sc-py2-pcep-for-else-loop",
      termId: "iterator",
      examCodes: ["pcep", "python-basic"],
      domain: "制御構文・for-elseループの挙動",
      prompt: "次の Python 関数 `def check(nums, target):` の処理は `for n in nums:` 内で `if n == target: return \"FOUND\"`、`if n < 0: break` と続き、ループの `else:` 節で `return \"COMPLETE\"`、さらにループ外末尾で `return \"ABORTED\"` となっている。`check([1, 2, 3], 9)`、`check([1, -1, 3], 9)`、`check([], 9)` の戻り値の組み合わせはどれか。",
      choices: [
        "`\"ABORTED\"`, `\"COMPLETE\"`, `\"ABORTED\"`（`else` は `break` で抜けた場合にのみ実行される）",
        "`\"COMPLETE\"`, `\"ABORTED\"`, `\"ABORTED\"`（空リスト `[]` ではループが1度も回らないため `else` もスキップされる）",
        "`\"ABORTED\"`, `\"ABORTED\"`, `\"COMPLETE\"`（`else` は要素が0件のときだけ実行される）",
        "`\"COMPLETE\"`, `\"ABORTED\"`, `\"COMPLETE\"`（`for-else` の `else` は `break` や `return` で中断されずループが自然終了したときに実行され、空リストでも実行される）"
      ],
      correct: 3,
      explanation: "Python の `for ... else:`（および `while ... else:`）の `else` 節は「`break` による途中離脱が1度も起きずにループが最後まで完了したとき（no-break）」に実行されます。`[1, 2, 3]` は `break` せず完走するため `\"COMPLETE\"`、`[1, -1, 3]` は `-1` で `break` するため `else` をスキップして `\"ABORTED\"`、空リスト `[]` も `break` せずに0回で自然終了するため `else` が実行されて `\"COMPLETE\"` になります。"
    },
    {
      id: "sc-py2-pcep-unpacking-args-kwargs",
      termId: "python-args-kwargs",
      examCodes: ["pcep", "python-basic"],
      domain: "関数引数・アンパックと*args/**kwargs",
      prompt: "`def f(a, *args, b=10, **kwargs): return (a, args, b, kwargs)` を定義し、`r1 = f(1, 2, 3, c=4)` を実行し、さらにアンパック代入 `first, *mid, last = [10, 20]` を実行した。`r1` と `(first, mid, last)` の値、および `f(1, 2, b=3, a=9)` の挙動として正しいものはどれか。",
      choices: [
        "`r1` は `(1, (2, 3), 10, {'c': 4})`、`(first, mid, last)` は `(10, [], 20)`。`b` は `*args` の後ろにあるためキーワード専用引数になり、`f(1, 2, b=3, a=9)` は `a` の重複指定で `TypeError` になる",
        "`r1` は `(1, [2, 3], 10, {'c': 4})`、`(first, mid, last)` は `(10, (), 20)`。`*args` はリスト、アンパックの `*mid` はタプルになる",
        "`r1` は `(1, (2,), 3, {'c': 4})` になり、`first, *mid, last = [10, 20]` は要素不足のため `ValueError` が発生する",
        "`f(1, 2, b=3, a=9)` は後の `a=9` が優先されて `a=9` で正常実行される"
      ],
      correct: 0,
      explanation: "関数定義の `*args` は余剰の位置引数を**タプル** `(2, 3)` として受け取り、`**kwargs` は未定義キーワード引数を辞書 `{'c': 4}` として受け取ります。また `*args` より後ろに置かれた `b=10` はキーワード専用引数になるため位置引数 `3` は `b` ではなく `args` に入ります。一方、シーケンスのスター付きアンパック代入 `first, *mid, last = [10, 20]` では `*mid` は0個以上の要素を常に**リスト**（ここでは `[]`）として受け取ります。なお位置引数とキーワード引数で同じ `a` を二重指定すると `TypeError: got multiple values for argument 'a'` になります。"
    },
    {
      id: "sc-py2-pcep-recursion-mutability",
      termId: "recursion",
      examCodes: ["pcep", "python-basic"],
      domain: "再帰関数・ミュータブルとイミュータブル引数",
      prompt: "次の再帰関数を実行したとき、`lst` と `tot` の最終値として正しいものはどれか。`def trace(n, acc, total): if n == 0: return; acc.append(n); total += n; trace(n - 1, acc, total)` に対し `lst = []; tot = 0; trace(3, lst, tot)` を実行する。",
      choices: [
        "`lst == [3, 2, 1]`、`tot == 6`（両方の引数変更が呼び出し元に反映される）",
        "`lst == []`、`tot == 0`（Python の関数引数はすべて値コピーのため元の変数は変化しない）",
        "`lst == [3, 2, 1]`、`tot == 0`（ミュータブルな `list` は `append` で元オブジェクトが変更されるが、イミュータブルな `int` の `total += n` は各フレーム内で新整数へ再束縛されるだけで呼び出し元の `tot` を変えない）",
        "`lst == [1, 2, 3]`、`tot == 6`（再帰呼び出しの戻り順に `append` が実行される）"
      ],
      correct: 2,
      explanation: "Python の引数渡しはオブジェクト参照渡し（call by object sharing）です。ミュータブルなリスト `lst` に対する `acc.append(n)` は同一リストをインプレース変更するため、再帰呼び出しの進行順に `3, 2, 1` が追加され `[3, 2, 1]` になります（`append` は再帰呼び出し前に書かれているため `[1, 2, 3]` にはなりません）。一方 `int` はイミュータブルのため、`total += n` は新しい `int` オブジェクトを生成してローカル名 `total` を再束縛するだけであり、呼び出し元の `tot` は `0` のまま変化しません。"
    },

    // =========================================================================
    // 6. Python 3 エンジニア認定実践試験（6問）
    // =========================================================================
    {
      id: "sc-py2-practical-dataclass-default-factory",
      termId: "python-dataclasses",
      examCodes: ["python-practical", "pcap"],
      domain: "データクラス・fieldと不変値オブジェクト",
      prompt: "Python の `@dataclass` で `class Order: id: int; items: list[str] = []` と定義したところ、クラス定義時に `ValueError: mutable default <class 'list'> for field items is not allowed` が発生した。このエラーの正しい修正方法と、`@dataclass(frozen=True)` を辞書のキー（ハッシュ可能）として使う際の条件として正しいものはどれか。",
      choices: [
        "`items: list[str] = list()` に書き換えればエラーは解消され、`frozen=True` にすれば `list` フィールドを含んでいても自動的にハッシュ可能になる",
        "`items: list[str] = field(default=[])` を使えばインスタンスごとに別リストが生成され、`frozen=True` のオブジェクトは `__setattr__` が無効化されるため一切のフィールド読み取りも制限される",
        "`items: list[str] = field(default_factory=list)` と指定してインスタンス生成ごとに新しい空リストを作成する。また `frozen=True` でハッシュ可能にするには、すべてのフィールド自体も不変・ハッシュ可能（例：`tuple[str, ...]`）である必要がある",
        "`@dataclass` ではミュータブル型をフィールドに持てないため、通常クラスで `__init__` を手書きするしか解決策がない"
      ],
      correct: 2,
      explanation: "`@dataclass` は全インスタンスが同一のミュータブル既定値（`[]` や `{}`）を共有するバグを防ぐため、クラス定義時に `ValueError` で拒否します。`field(default_factory=list)`（引数なしファクトリ関数を渡す）とすることでインスタンス生成のたびに新しいリストが作られます（`list()` や `field(default=[])` では同じくエラー）。また `@dataclass(frozen=True)` は `__hash__` を自動生成しますが、内部で全フィールドのハッシュ値を計算するため、フィールドにミュータブルな `list` が含まれると `hash()` 呼び出し時に `TypeError: unhashable type: 'list'` になります。"
    },
    {
      id: "sc-py2-practical-mock-pytest-fixture",
      termId: "mock-stub-spy-fake",
      examCodes: ["python-practical"],
      domain: "テスト設計・unittest.mockとpytestフィクスチャ",
      prompt: "`service.py` の先頭で `from client import fetch_rate` とインポートし、関数内で `fetch_rate()` を呼んでいる。ところが `test_service.py` で `@unittest.mock.patch(\"client.fetch_rate\", return_value=150.0)` を付けたのに、CI で実際の外部 HTTP 通信が走って失敗した。原因と正しいモック対象・`pytest` での前後処理（setup/teardown）の書き方はどれか。",
      choices: [
        "`patch` は `return_value` ではなく `side_effect=150.0` を指定しないと本物の関数が実行されてしまい、`pytest` の teardown は `try/except` でのみ書く",
        "`from ... import ...` で読み込んだ関数は Python の仕様上モック不可能なため、`service.py` 側を常に `import client` に書き換えるしか方法がない",
        "`patch` デコレータは `unittest.TestCase` 継承クラス専用であり、`pytest` の関数テストでは無視される",
        "`service.py` が自身の名前空間に `fetch_rate` を直接束縛しているため、定義元ではなく参照先の `@patch(\"service.fetch_rate\", return_value=150.0)` をパッチする必要がある。また `pytest` では `@pytest.fixture` 内でリソース生成後に `yield` し、その後ろにクリーンアップ処理を書く"
      ],
      correct: 3,
      explanation: "`unittest.mock.patch` の鉄則は「定義されている場所ではなく、参照（ルックアップ）される場所をパッチする（patch where it is used）」です。`from client import fetch_rate` により `service.fetch_rate` に関数参照が束縛済みのため、`client.fetch_rate` を差し替えても `service` 内の呼び出しには影響しません。`@patch(\"service.fetch_rate\")` とすれば `service.py` を変更せず差し替えられ、`pytest` でも利用可能です。また `pytest` フィクスチャは `yield` の前が setup、テスト終了後に実行される `yield` の後ろが teardown となります。"
    },
    {
      id: "sc-py2-practical-typing-protocol",
      termId: "python-protocol",
      examCodes: ["python-practical"],
      domain: "型ヒント・typing.Protocolと構造的部分型",
      prompt: "ライブラリ関数 `def export(writer: Storage, data: bytes) -> None:` において、サードパーティ製クラスに基底クラス継承を強制することなく、`def save(self, data: bytes) -> int:` メソッドさえ持っていれば静的型チェッカ（mypy / pyright）で型安全に受け入れたい。最も適切な設計と Python の型ヒントの実行時挙動の説明はどれか。",
      choices: [
        "`class Storage(abc.ABC):` を定義すれば、継承していないサードパーティ製クラスでもメソッド名さえ一致していれば mypy が自動的に `Storage` のサブタイプと認識する",
        "`class Storage(typing.Protocol): def save(self, data: bytes) -> int: ...` と構造的部分型を定義すれば継承不要で静的型検証できる。なお型ヒントはデフォルトでは実行時に型チェックされず、型違反があっても自動的に `TypeError` にはならない",
        "`typing.Protocol` を継承したインターフェースを引数型に指定すると、Python インタプリタが実行時にもメソッドシグネチャと戻り値型を完全検証し、不一致なら `TypeError` を投げる",
        "`Optional[Storage]` は「引数自体を省略可能」という意味であり、`None` を渡すことは静的型チェッカでエラーになる"
      ],
      correct: 1,
      explanation: "`typing.Protocol` は構造的部分型（静的なダックタイピング）を実現し、明示的な継承関係がなくても必要なメソッド名とシグネチャを満たすクラスを静的型チェッカが適合とみなします。一方 `abc.ABC` は公称的部分型のため継承（または明示的な `.register()`）が必要です。また Python の型アノテーションは基本的に静的解析ツール向けで実行時には強制されません（`@runtime_checkable` を付けて `isinstance()` してもメソッド存在確認のみで引数・戻り値型までは検証されません）。なお `Optional[T]` は `T | None`（`Union[T, None]`）の意味です。"
    },
    {
      id: "sc-py2-practical-venv-pyproject-package",
      termId: "python-venv",
      examCodes: ["python-practical", "pcap"],
      domain: "仮想環境・パッケージ設計と相対インポート",
      prompt: "`pyproject.toml` と `src/myapp/` 配下に `__init__.py`、`utils.py`、`sub/worker.py` を持つプロジェクトで、`worker.py` 内の `from ..utils import parse` をテストしようと仮想環境（`venv`）有効化後に `python src/myapp/sub/worker.py` と直接実行したところ `ImportError: attempted relative import with no known parent package` が発生した。原因と正しい実行・開発インストール手順はどれか。",
      choices: [
        "スクリプトをファイルパスで直接実行すると `__package__` が空になり親パッケージを解決できないため、`venv` 内で `pip install -e .`（編集可能インストール）を実行したうえで `python -m myapp.sub.worker` のようにモジュール実行する",
        "`pyproject.toml` を使うプロジェクトでは相対インポート自体が廃止されたため、必ず `sys.path.append(\"../..\")` をコード内に書き込む必要がある",
        "`venv` を作成すると標準ライブラリ以外の自前パッケージは一切インポートできなくなるため、システムグローバルの Python 環境へ `pip install` すべきである",
        "`src/myapp/sub/` 内の `__init__.py` を削除すれば `python src/myapp/sub/worker.py` で相対インポートが通るようになる"
      ],
      correct: 0,
      explanation: "パッケージ内部のモジュールを `python path/to/worker.py` として直接起動するとトップレベルスクリプト（`__name__ == \"__main__\"`, `__package__ == \"\"`）扱いになり、親パッケージを辿る相対インポート（`from ..utils import parse`）が失敗します。PEP 517/518/621 に従う `pyproject.toml` プロジェクトでは、`venv` を有効化して `pip install -e .` で編集可能インストールし、`python -m myapp.sub.worker` とモジュール指定で起動するのが正しい手順です。`sys.path` の場当たり的な改変やシステム Python の汚染は避けるべきです。"
    },
    {
      id: "sc-py2-practical-dunder-eq-hash",
      termId: "python-dunder-methods",
      examCodes: ["python-practical", "pcap"],
      domain: "特殊メソッド・__eq__と__hash__の契約",
      prompt: "ユーザーを表す `class User:` に `def __init__(self, uid, name): self.uid = uid; self.name = name` と `def __eq__(self, other): return isinstance(other, User) and self.uid == other.uid` を実装した。ところが `s = {User(1, \"A\")}` と集合に入れた瞬間 `TypeError: unhashable type: 'User'` が発生した。原因と正しい対処法はどれか。",
      choices: [
        "Python 3 のすべてのユーザー定義クラスはデフォルトでハッシュ不可のため、常に `__hash__` を実装しないと `set` に入れられない",
        "`__eq__` 内で `isinstance` を使ったことが原因であり、`type(other) is User` に書き換えれば自動的にハッシュ可能になる",
        "`def __hash__(self): return hash(self.name)` を実装すれば、`self.name` を後から変更しても `set` や `dict` での検索は正しく動作する",
        "Python 3 では `__eq__` をオーバーライドして `__hash__` を定義しないと、等価オブジェクトのハッシュ一致契約（`a == b` なら `hash(a) == hash(b)`）を守るため `__hash__` が自動的に `None` に設定される。不変な識別子 `uid` のみを用いた `def __hash__(self): return hash(self.uid)` を実装する"
      ],
      correct: 3,
      explanation: "Python 3 の通常クラスはデフォルトでは `object.__eq__`（同一性比較）と `object.__hash__` を継承してハッシュ可能ですが、`__eq__` のみを独自定義すると `a == b` なのに `hash(a) != hash(b)` となる契約違反を防ぐため Python が自動的に `__hash__ = None` とします。対処法は `__eq__` の判定に使う不変属性 `uid` のみに基づく `__hash__` を定義することです。`__eq__` で使わない属性や可変属性（`self.name`）を `__hash__` に含めると、`a == b` との不整合や登録後変更による検索不能バグを引き起こします。"
    },
    {
      id: "sc-py2-practical-asyncio-blocking",
      termId: "python-asyncio",
      examCodes: ["python-practical"],
      domain: "非同期処理・asyncioイベントループとブロッキング回避",
      prompt: "`asyncio.gather(*(fetch(u) for u in urls))` で 50 件の外部 API（各2秒応答）を並行取得するつもりが、処理全体が約 100 秒もかかってしまった。調査すると `async def fetch(url):` 内部で同期ライブラリの `requests.get(url)`（および `time.sleep(2)`）を直接呼んでいた。原因と適切な改善策はどれか。",
      choices: [
        "`asyncio` は単一スレッドのイベントループ上で協調的マルチタスクを行うため、同期的な `requests.get` や `time.sleep` は制御をループへ返さず全コルーチンを直列ブロックしてしまう。`httpx.AsyncClient`/`aiohttp` や `await asyncio.sleep(2)` に置き換えるか、同期処理が避けられない場合は `await asyncio.to_thread(requests.get, url)` で別スレッドへ逃がす",
        "`asyncio.gather` は内部的にコルーチンを1つずつ逐次実行する仕様のため、`for u in urls: await fetch(u)` に書き換えれば2秒で並列完了する",
        "`async def` 内で呼ぶ関数は Python が自動で非同期化するため原因は接続数上限にあり、`asyncio.Semaphore(50)` を追加すれば `requests.get` のまま2秒で終わる",
        "`time.sleep(2)` の前に `await` を付けて `await time.sleep(2)` にすれば非ブロッキング待機へ切り替わる"
      ],
      correct: 0,
      explanation: "`asyncio` のイベントループは単一スレッドで動作し、コルーチンが `await` で待機ポイントへ到達したときにだけ別タスクへ切り替わります。同期ブロッキング関数（`requests.get` や `time.sleep`）を直接呼ぶとイベントループ自体が停止して50件が直列実行（2秒×50＝100秒）になります。非同期対応ライブラリ（`httpx.AsyncClient` 等）や `await asyncio.sleep()` を使うのが基本で、どうしても同期 I/O ライブラリを使う場合は `await asyncio.to_thread(...)` でワーカースレッドへオフロードします。なお `for ...: await fetch(u)` は完全な直列実行であり、`time.sleep` はコルーチンを返さないため `await time.sleep(2)` は `TypeError` になります。"
    },

    // =========================================================================
    // 7. PCAP（6問）
    // =========================================================================
    {
      id: "sc-py2-pcap-generator-exhaustion",
      termId: "generator",
      examCodes: ["pcap", "python-practical"],
      domain: "イテレータ・ジェネレータの遅延評価と枯渇",
      prompt: "次の Python コードを実行したときの `s1` と `s2` の値、および数千万行のログ処理でリスト内包表記よりジェネレータ（`yield` やジェネレータ式）が有利な理由として正しいものはどれか。`gen = (x * x for x in range(4)); s1 = sum(gen); s2 = list(gen)`",
      choices: [
        "`s1 = 14`、`s2 = [0, 1, 4, 9]`。ジェネレータ式は反復終了後に自動で先頭へ巻き戻るため何度でも再利用でき、かつ C 言語実装のためリストより常に高速である",
        "`s1 = 14`、`s2 = []`。ジェネレータは1回限りのイテレータのため `sum(gen)` で消費し切ると枯渇して空になる（`list()` が `StopIteration` を捕捉）。また1要素ずつ遅延生成するためメモリ使用量を O(1) に抑えられる",
        "`s1 = 14`、`s2` の行で枯渇したジェネレータに再アクセスしたため `StopIteration` 例外がそのまま送出されてプログラムが停止する",
        "`s1 = 30`、`s2 = []`。`range(4)` は `1` から `4` までを生成するため `1+4+9+16=30` になる"
      ],
      correct: 1,
      explanation: "ジェネレータ式 `(x * x for x in range(4))` は `0, 1, 4, 9` を遅延生成するイテレータです。`sum(gen)` で全要素を消費（`0+1+4+9=14`）すると枯渇し、先頭へ巻き戻ることはないため、直後の `list(gen)` は即座に `StopIteration` を受けて空リスト `[]` を返します（`list()` 自体が `StopIteration` を終了条件として処理するため例外は外へ漏れません）。全要素をメモリに展開するリスト内包表記と異なり、ジェネレータは1件ずつ生成・処理するため大規模ログでも省メモリ（O(1)）で扱えます。"
    },
    {
      id: "sc-py2-pcap-decorator-functools-wraps",
      termId: "decorator-pattern",
      examCodes: ["pcap", "python-practical"],
      domain: "デコレータ・functools.wrapsと適用順序",
      prompt: "次のデコレータを適用したとき、`calc_tax.__name__` と `calc_tax.__doc__` の値はどうなるか。また改善方法と、複数デコレータ `@dec_a` の下に `@dec_b` を重ねたときの等価表現として正しいものはどれか。`def trace(fn): def wrapper(*args, **kwargs): return fn(*args, **kwargs); return wrapper` の下で `@trace` を `def calc_tax(price): \"\"\"税込計算\"\"\"; return int(price * 1.1)` に適用する。",
      choices: [
        "`calc_tax.__name__` は `\"wrapper\"`、`__doc__` は `None` になる。`wrapper` に `@functools.wraps(fn)` を付与すれば元のメタデータを保持でき、重ね掛け `@dec_a` / `@dec_b` は `dec_a(dec_b(fn))` と等価である",
        "`calc_tax.__name__` は `\"calc_tax\"`、`__doc__` は `\"税込計算\"` のまま自動で引き継がれ、重ね掛け `@dec_a` / `@dec_b` は `dec_b(dec_a(fn))` と等価である",
        "`calc_tax.__name__` は `\"trace\"`、`__doc__` は `\"税込計算\"` になる。`wrapper` の中で `return fn` と書けばメタデータが保持される",
        "`@functools.wraps(fn)` は `trace` 関数自体の上に付与するものであり、`wrapper` の上に書くと `TypeError` になる"
      ],
      correct: 0,
      explanation: "デコレータは関数オブジェクトを返り値の `wrapper` へ差し替えるため、何もしなければ `calc_tax.__name__` は `\"wrapper\"`、`__doc__` は `None` に上書きされ、ドキュメント生成やテスト・フレームワークのイントロスペクションが壊れます。内側の `wrapper` 定義に `@functools.wraps(fn)` を付けることで `__name__`・`__doc__`・`__annotations__` 等がコピーされ `__wrapped__` も設定されます。また複数デコレータは関数に近い下側から先に適用されるため `@dec_a` の下に `@dec_b` は `dec_a(dec_b(fn))` です。"
    },
    {
      id: "sc-py2-pcap-class-vs-instance-var",
      termId: "encapsulation",
      examCodes: ["pcap", "python-practical"],
      domain: "クラス設計・クラス変数とインスタンス変数の罠",
      prompt: "次の Python クラスで `t1 = Team(\"Alpha\"); t2 = Team(\"Beta\")` を生成した直後の `t1.members`、`t1.count`、`Team.count` の値として正しいものはどれか。`class Team: members = []; count = 0` とし、`def __init__(self, name): self.name = name; self.count += 1; self.members.append(name)` と定義している。",
      choices: [
        "`t1.members == ['Alpha']`、`t1.count == 1`、`Team.count == 2`",
        "`t1.members == ['Alpha', 'Beta']`、`t1.count == 2`、`Team.count == 2`",
        "`t1.members == ['Alpha', 'Beta']`、`t1.count == 1`、`Team.count == 0`",
        "`t1.members == ['Alpha']`、`t1.count == 1`、`Team.count == 0`"
      ],
      correct: 2,
      explanation: "`self.members.append(name)` は属性参照でクラス変数 `Team.members`（同一リスト）を見つけてインプレース変更するため、全インスタンスで共有され `t1.members` は `['Alpha', 'Beta']` になります。一方 `self.count += 1` は `self.count = self.count + 1`（`int` は不変）と等価であり、右辺でクラス変数 `Team.count`（`0`）を読んだ後、左辺で各インスタンス固有の属性 `self.count = 1` を新規作成（シャドーイング）します。そのため `t1.count` は `1`、`Team.count` は一度も増えず `0` のままです。正しく設計するには `self.members = []` を `__init__` 内で初期化し、共有カウンタは `Team.count += 1` と明示します。"
    },
    {
      id: "sc-py2-pcap-mro-c3-super",
      termId: "python-mro",
      examCodes: ["pcap", "python-practical"],
      domain: "多重継承・MRO（C3線形化）とsuper()",
      prompt: "ダイヤモンド継承 `class A: def run(self): return [\"A\"]`、`class B(A): def run(self): return [\"B\"] + super().run()`、`class C(A): def run(self): return [\"C\"] + super().run()`、`class D(B, C): def run(self): return [\"D\"] + super().run()` がある。`D().run()` の戻り値と、仮に `B.run` 内を `A.run(self)` と直接呼び出しに書き換えた場合の影響として正しいものはどれか。",
      choices: [
        "`['D', 'B', 'A', 'C', 'A']` が返る（`B` と `C` の両方が親 `A` を呼ぶため `A.run` が2回実行される）",
        "`['D', 'B', 'C', 'A']` が返る（C3 線形化による `D.__mro__` は `D -> B -> C -> A -> object` であり、`B` 内の `super()` は `C` へ委譲するため `A.run` は1回だけ実行される）。`B` で `A.run(self)` を直接呼ぶと `C.run` がスキップされ `['D', 'B', 'A']` になる",
        "`['D', 'C', 'B', 'A']` が返る（多重継承では右側の親クラス `C` が先に探索される）",
        "ダイヤモンド継承はメソッド解決が曖昧なため `class D(B, C):` の定義時に `TypeError` になる"
      ],
      correct: 1,
      explanation: "Python の多重継承では C3 線形化アルゴリズムで一貫したメソッド解決順序（MRO）が決定され、`D.__mro__` は `(D, B, C, A, object)` になります。`super()` は静的な直近の親クラスではなく「実行時インスタンスの MRO 上で次のクラス」を呼び出すため、`B.run` 内の `super().run()` は `C.run` を呼び、最終的に `['D', 'B', 'C', 'A']` と `A.run` が重複なく1回だけ呼ばれます。もし `B` で `A.run(self)` とハードコードすると MRO チェーンが断ち切られ `C.run` が全く実行されなくなります。"
    },
    {
      id: "sc-py2-pcap-exception-hierarchy-chaining",
      termId: "python-exception-chaining",
      examCodes: ["pcap", "python-practical"],
      domain: "例外階層・カスタム例外と例外チェーン",
      prompt: "次の例外実装をレビューしたところ3つの指摘事項が見つかった。`(1) class AppError(BaseException): pass`、`(2) try: parse(x) except Exception: ... except ValueError: ...`、`(3) except KeyError as e: raise ConfigError(\"missing\") from e`。それぞれの評価として正しいものはどれか。",
      choices: [
        "`(1)` は全例外の基底 `BaseException` を継承する推奨設計であり、`(2)` は最も具体的な `ValueError` 節が優先実行され、`(3)` は元例外 `e` のトレースバックを隠蔽する",
        "`(1)` は問題ないが、`(2)` は構文エラー（`SyntaxError`）になり、`(3)` の `from e` は Python 3 では非推奨である",
        "`(1)` は `KeyboardInterrupt` 等と並ぶ `BaseException` を直接継承すると `except Exception:` で捕捉できず誤り（通常は `Exception` を継承すべき）、`(2)` は親の `Exception` が先にあるため後続の `ValueError` 節が到達不能になり誤り、`(3)` は原因例外を `__cause__` に明示連鎖させる正しい記述である",
        "`(1)` と `(2)` はどちらも正しく、`(3)` だけが `raise ConfigError(\"missing\") from None` と書かないと元例外 `KeyError` が再送出されてしまうため誤りである"
      ],
      correct: 2,
      explanation: "カスタム業務例外は `Exception` を継承するのが原則です。`BaseException` を直接継承すると `except Exception:` を素通りしてしまい、`SystemExit` や `KeyboardInterrupt` といった制御用例外と混同されます。また `except` 節は上から順に `isinstance` で照合されるため、上位の `Exception` を先に書くと下位の `ValueError` は一切実行されません（構文エラーにはならず静かにバグになります）。一方 `raise ConfigError(...) from e` は元例外 `e` を `__cause__` に紐づけてデバッグ性を高める明示的例外チェーン（PEP 3134）の推奨記法です。"
    },
    {
      id: "sc-py2-pcap-closure-late-binding",
      termId: "closure",
      examCodes: ["pcap", "python-practical"],
      domain: "クロージャ・ループ内の遅延束縛（Late Binding）",
      prompt: "次の Python コードを実行したときの `result` の値と、期待通り `[10, 11, 12]` を得るための正しい修正方法はどれか。`funcs = [lambda x: x + i for i in range(3)]; result = [f(10) for f in funcs]`",
      choices: [
        "`result` は `[10, 11, 12]` になる。リスト内包表記は反復ごとに独立したスコープを作るため `i` の値がその場で固定される",
        "`result` は `[10, 10, 10]` になる。ラムダ式は最初の反復値 `0` だけをキャッシュする",
        "内包表記の外で `f(10)` を呼ぶ時点でループ変数 `i` は破棄済みのため `NameError` が発生する",
        "`result` は `[12, 12, 12]` になる。クロージャは変数 `i` の値ではなく参照を遅延束縛するため呼出時の最終値 `2` が全関数で参照される。`lambda x, i=i: x + i` のようにデフォルト引数で各反復の値を束縛すれば `[10, 11, 12]` になる"
      ],
      correct: 3,
      explanation: "Python のクロージャは自由変数 `i` の値を関数作成時にコピーするのではなく、変数セルへの参照を保持して関数実行時に評価します（遅延束縛：Late Binding）。そのためループ終了後に各ラムダを呼び出すと、3つすべてが最終値 `i == 2` を参照し `[12, 12, 12]` になります。デフォルト引数は関数定義時に即座に評価される性質を利用し `lambda x, i=i: x + i`（あるいは `functools.partial`）とすることで、各反復の `0, 1, 2` を個別に束縛できます。"
    },

    // =========================================================================
    // 8. Python 3 エンジニア認定データ分析試験（6問）
    // =========================================================================
    {
      id: "sc-py2-data-pandas-loc-iloc-copy",
      termId: "sw-pandas",
      examCodes: ["python-data", "python-data-practical"],
      domain: "Pandas・loc/ilocとSettingWithCopyWarning",
      prompt: "`df = pd.DataFrame({\"price\": [100, 200, 300, 400]}, index=[10, 20, 30, 40])` に対し、`(1) df.loc[10:20]` と `df.iloc[0:2]` の違い、および `(2) df[df[\"price\"] >= 200][\"price\"] = 0` と書いた際に `SettingWithCopyWarning` が出て元の `df` が更新されない問題への正しい修正はどれか。",
      choices: [
        "`df.loc[10:20]` はラベル指定かつ終端 `20` を含む2行、`df.iloc[0:2]` は0始まりの整数位置指定かつ終端 `2` を含まない2行を返す。またチェーン代入は一時コピーへ書き込んでしまう恐れがあるため `df.loc[df[\"price\"] >= 200, \"price\"] = 0` と単一の `.loc` で代入する",
        "`df.loc[10:20]` も `df.iloc[0:2]` も Python 標準スライスと同様に終端を含まないため、`df.loc[10:20]` は1行（index 10 のみ）を返す。修正には `df.iloc[df[\"price\"] >= 200][\"price\"] = 0` と書けばよい",
        "`df.iloc[10:20]` と書けばラベル `10`〜`20` の2行が取得でき、`SettingWithCopyWarning` は単なる情報ログなので無視しても必ず元の `df` が更新される",
        "`df[df[\"price\"] >= 200].loc[:, \"price\"] = 0` に変えればチェーンインデックスが解消され必ず `df` が更新される"
      ],
      correct: 0,
      explanation: "Pandas の `.loc` はラベルベースでスライスの**終端を含む**（`10:20` で index 10 と 20 の2行）のに対し、`.iloc` は0始まりの位置ベースで**終端を含まない**（`0:2` で0番目と1番目の2行；`iloc[10:20]` は範囲外で空 DataFrame）。また `df[条件][\"price\"] = 0` のようなチェーンインデックスは最初の抽出がコピーを返す場合があり、元の `df` が変更されず `SettingWithCopyWarning` が発生します（`df[条件].loc[:, \"price\"] = 0` もチェーンのままなので不可）。単一の `df.loc[行条件, 列名] = 値` で直接代入するか、別オブジェクトとして扱う場合は明示的に `.copy()` を使います。"
    },
    {
      id: "sc-py2-data-numpy-broadcast-view-copy",
      termId: "numpy-broadcasting",
      examCodes: ["python-data", "python-data-practical"],
      domain: "NumPy・ブロードキャスティングとビュー/コピー",
      prompt: "`a = np.arange(12).reshape(3, 4)` に対して、各行から行平均を引こうと `m = a.mean(axis=1); centered = a - m` を実行したところ `ValueError: operands could not be broadcast together with shapes (3,4) (3,)` が発生した。また `v = a[:, :2]; v[0, 0] = 999` を実行したとき `a[0, 0]` はどうなるか。原因・修正方法・ビュー挙動の正しい組み合わせはどれか。",
      choices: [
        "NumPy のブロードキャスティングは先頭次元から照合するため `a.mean(axis=0)` へ変えれば各行から行平均を引ける。またスライス `v = a[:, :2]` は独立したコピーを返すため `a[0, 0]` は `0` のまま変化しない",
        "`a - m.T` と転置すれば1次元配列 `(3,)` が `(3, 1)` へ変換されて計算できる。またファンシーインデックス `a[[0, 2], :]` もビューを返すため元配列を変更する",
        "`a` の形状を `a.reshape(4, 3)` に変えて引けば同じ行平均減算が得られ、`v[0, 0] = 999` は読み取り専用エラーになる",
        "ブロードキャスティングは末尾次元から比較するため `(3, 4)` と `(3,)` は `4 != 3` で不一致になる。`a.mean(axis=1, keepdims=True)`（または `m[:, np.newaxis]`）で形状を `(3, 1)` にすれば計算できる。また基本スライス `a[:, :2]` はメモリを共有するビューを返すため `a[0, 0]` も `999` に書き換わる"
      ],
      correct: 3,
      explanation: "NumPy のブロードキャスティングは「末尾（右端）の軸から」各軸のサイズが一致するか一方が `1` であることを要求します。`a` `(3, 4)` と `m` `(3,)` は末尾が `4` と `3` で不整合になるため、`keepdims=True` や `m[:, np.newaxis]` で `(3, 1)` にすれば列方向へ拡張されて行平均を減算できます（1次元配列に `.T` を掛けても形状は `(3,)` のまま変わりません）。また基本スライス `a[:, :2]` は元配列とメモリを共有する「ビュー」を返すため `v[0, 0] = 999` は `a[0, 0]` を変更します（独立させるには `.copy()` が必要；逆にファンシーインデックスやブールマスク抽出はコピーを返します）。"
    },
    {
      id: "sc-py2-data-leakage-scaler-pipeline",
      termId: "normalization-and-standardization",
      examCodes: ["python-data", "python-data-practical"],
      domain: "前処理・データリーケージ防止とPipeline",
      prompt: "ある分析者が全データ `X` に対して `X_scaled = StandardScaler().fit_transform(X)` を実行した後に `train_test_split` と 5 分割 `cross_val_score` を行ったところ、検証スコアが異常に高く出たにもかかわらず本番データで精度が大きく低下した。原因と scikit-learn における正しい実装方法はどれか。",
      choices: [
        "`StandardScaler` はテストデータを含めた全データで `fit_transform` したほうが母集団分布に近づくためリークではなく、原因は 5 分割の分割数不足のみである",
        "分割前に全データで `fit` したことでテスト／検証データの平均・標準偏差が学習側へ漏洩（データリーケージ）し、検証性能が楽観的に過大評価された。`train_test_split` 後に学習データのみで `fit` し、交差検証では `Pipeline([(\"scaler\", StandardScaler()), (\"clf\", LogisticRegression())])` を `cross_val_score` へ渡して各フォールドの学習分割内だけで `fit` させる",
        "テストデータ側でも `StandardScaler().fit_transform(X_test)` を独立に呼び出せば学習データと分離されるため、最も正しい前処理手順である",
        "`StandardScaler` を `MinMaxScaler` へ変更すれば、全データに対する事前 `fit_transform` でもデータリーケージは一切発生しない"
      ],
      correct: 1,
      explanation: "特徴量スケーリング・欠損補完・特徴量選択などの前処理をデータ分割前に全データへ `fit` すると、未知であるはずの評価データの統計量（平均・分散・最大最小など）が学習過程へ漏れ込むデータリーケージが発生し、交差検証スコアが過大評価されます。正しくは分割後の学習データのみで `fit` し、テストデータには学習側で得たパラメータを使って `transform` のみを適用します（テスト側で新たに `fit_transform` すると学習時と基準スケールがズレてしまい誤り）。交差検証では `Pipeline` に組み込むことで各フォールドごとに安全に学習側のみで `fit` されます。"
    },
    {
      id: "sc-py2-data-outlier-iqr-robust",
      termId: "feature-scaling-minmax-robust",
      examCodes: ["python-data", "python-data-practical"],
      domain: "外れ値処理・IQRとスケーリング選択",
      prompt: "顧客の年収データ（非負・強い右裾分布）には、入力ミスではない実在の超富裕層（中央値の 100 倍）が数名含まれている。`MinMaxScaler` を適用したところ、一般顧客 99% の値が `[0.00, 0.02]` の狭い区間に押し潰され、線形回帰や距離ベースモデルの予測精度が悪化した。外れ値の確認方法と適切な変換・スケーリング戦略はどれか。",
      choices: [
        "`MinMaxScaler` の代わりに標準化（`StandardScaler`）を使えば平均と標準偏差は外れ値の影響を受けないため、変換なしで完全に解決する",
        "IQR ルール（`Q3 + 1.5 * IQR` 超）に該当するレコードはデータ品質を保つため実在顧客であっても無条件にすべて削除すべきである",
        "箱ひげ図や IQR 基準で外れ値の原因（入力異常か実在データか）を確認したうえで、実在する右裾分布には対数変換（`np.log1p` 等）や、中央値と四分位範囲（IQR）を基準とする `RobustScaler` を組み合わせて極端値の影響を抑える",
        "特徴量の最大値を `0` にクリップすれば一般顧客の分布が正規分布へ自動変換される"
      ],
      correct: 2,
      explanation: "`MinMaxScaler` は最小値・最大値に強く引きずられるため、極端な外れ値が1件あるだけで残り大半のデータが極小範囲へ圧縮されます。`StandardScaler` の平均・標準偏差も外れ値の影響を大きく受けるため万能ではありません。まず箱ひげ図や IQR（`Q1 - 1.5×IQR` 〜 `Q3 + 1.5×IQR`）で誤入力か実在する極端値かを確認し、実在する重要な顧客データを安易に削除するのではなく、右裾の歪みを和らげる対数変換（`np.log1p`）や、外れ値に頑健な中央値・IQR を使う `RobustScaler`（あるいは Winsorizing 等）を適用するのが定石です。"
    },
    {
      id: "sc-py2-data-pca-standardization",
      termId: "principal-component-analysis",
      examCodes: ["python-data", "python-data-practical"],
      domain: "次元削減・PCA前の標準化",
      prompt: "年収（単位：円、範囲 200 万〜2,000 万）と月間来店回数（範囲 1〜30）を含む顧客テーブルに前処理なしで `PCA(n_components=2)` を適用したところ、第1主成分の寄与率が 99.98% となり、その負荷量がほぼ年収のみに偏った。原因と正しい前処理・主成分数の決め方はどれか。",
      choices: [
        "PCA は分散が最大になる直交軸を探すため、数値スケールの大きい年収の分散が共分散行列を支配してしまう。事前に学習データで `StandardScaler` により各特徴量を標準化（平均 0・分散 1）してから PCA を適用し、累積寄与率（`explained_variance_ratio_.cumsum()`）などを参考に主成分数を決める",
        "PCA は内部で自動的に相関行列ベースへ正規化してから計算するためスケール差は無関係であり、第1主成分の寄与率 99.98% は年収だけで顧客行動を完全説明できるという正しい結果である",
        "`PCA(whiten=True)` を指定すれば入力データの標準化を行わなくても年収のスケール支配を事前に打ち消せる",
        "目的変数 `y` を PCA の入力列に含めてフィットすれば、予測に重要な来店回数の重みが自動で引き上げられる"
      ],
      correct: 0,
      explanation: "主成分分析（PCA）は特徴量の分散を最大化する方向を第1主成分として抽出するため、単位や桁数が大きく異なる変数をそのまま投入すると、最も数値の大きい変数（年収）だけで分散のほぼすべてが占められてしまいます。事前に `StandardScaler` で標準化して相関行列ベースの PCA と等価にしたうえで、累積寄与率やスクリープロットで圧縮次元を選定するのが必須手順です。なお `whiten=True` は PCA 出力後の主成分分散を揃える処理であり入力スケール支配を防げず、教師なし手法である PCA に目的変数 `y` を含めるとテスト時に適用できず深刻なリークになります。"
    },
    {
      id: "sc-py2-data-kmeans-scaling-silhouette",
      termId: "k-means-clustering",
      examCodes: ["python-data"],
      domain: "クラスタリング・k-meansのスケール依存とk選定",
      prompt: "小売顧客の購買金額（0〜500,000 円）と最終購買からの経過日数（1〜365 日）をそのまま `KMeans` に投入してセグメント分割したところ、クラスタ境界がほぼ購買金額だけで決まってしまい、さらに適切なクラスタ数 `k` の決め方と初期値依存への対処も課題になっている。最も適切な分析手順はどれか。",
      choices: [
        "`KMeans` はツリー系モデルと同様にスケール不変のため標準化は不要であり、クラスタ内誤差平方和（SSE / inertia）が最小になる最大の `k`（データ件数と同じ `k`）を選ぶのが最適である",
        "`init=\"random\"` と `n_init=1` に固定すれば再現性と大域最適解が常に保証され、シルエット係数は `0` に近いほど良好なクラスタ分離を示す",
        "`KMeans` は必ず非凸（三日月型など）クラスタも正確に分離できるため、前処理を行わず `k` を交差検証の Accuracy で最適化すればよい",
        "ユークリッド距離を使う `KMeans` は特徴量スケールに強く依存するため事前に標準化し、初期重心依存を抑える `init=\"k-means++\"` と複数回試行（`n_init`）を用いたうえで、エルボー法（SSE の屈曲点）とシルエット係数（`-1`〜`1` で `1` に近いほど凝集・分離が良好）および業務解釈を組み合わせて `k` を選定する"
      ],
      correct: 3,
      explanation: "k-means 法はユークリッド距離を最小化するため、数値桁が大きい購買金額に距離が支配されないよう事前の標準化が不可欠です。また初期重心の選び方によって局所最適解に陥るため、`k-means++` 初期化と複数回の試行（`n_init`）で最小 SSE を選びます。SSE 自体は `k` を増やすほど単調減少して `k=N` で 0 になるため単純最小化は誤りであり、エルボー法とシルエット係数（1 に近いほど良好、0 付近は境界重複、負値は誤分類示唆）を併用して業務上意味のある `k` を決定します。なお教師なし手法のため正解ラベルによる Accuracy は使えず、球状クラスタを仮定するため三日月型など非凸形状には不向きです。"
    },

    // =========================================================================
    // 9. Python 3 エンジニア認定データ分析実践試験（6問）
    // =========================================================================
    {
      id: "sc-py2-dataprac-missing-mcar-mar-variance",
      termId: "missing-value-imputation",
      examCodes: ["python-data-practical", "python-data"],
      domain: "欠損値戦略・MCAR/MARと平均値補完のリスク",
      prompt: "健診データで「血圧」の 30% が欠損しており、分析すると高齢の受診者ほど欠損率が高い傾向（観測済みの `age` に欠損確率が依存する MAR：Missing At Random）が確認された。この欠損に対して全レコードの単純平均値で一律補完した場合の統計的弊害と、より適切な対応はどれか。",
      choices: [
        "MAR の欠損ならリストワイズ削除（`dropna()`）を行えば推定量に一切バイアスは生じず、標本サイズ 30% 減以外のデメリットはない",
        "単純平均値補完を行うと元データの分散が過大に膨張し、さらに変数間の相関係数が人工的に 1 へ近づく問題が生じるため、最頻値補完へ変えるべきである",
        "MAR 下での単純平均値補完は年齢依存の偏りを歪めるうえ、同じ値を大量に埋めることで分散が過小評価（縮小）され他変数との相関も弱まる。学習データのみでフィットした `IterativeImputer`（MICE）や `KNNImputer` など他変数を活用したモデル補完を検討し、必要に応じて欠損フラグ（`MissingIndicator`）を併用する",
        "血圧の欠損が観測可能な `age` に依存しているため分類は MNAR（Missing Not At Random）であり、全特徴量から血圧を完全に除外する以外に方法はない"
      ],
      correct: 2,
      explanation: "欠損確率が「観測された他変数（`age`）」に依存するケースは MAR（Missing At Random）に分類されます（未観測の値自体に依存するのが MNAR、完全に無作為なのが MCAR）。MAR 下での `dropna()` は高齢者層を偏って削るため選択バイアスを生みます。また単純平均値補完は全体の平均付近に同一値を大量補完するため、分散が人工的に縮小し標準誤差や信頼区間・変数間相関が歪みます。観測済みの他変数を説明変数として補完する `IterativeImputer` / `KNNImputer`（必ず学習データのみで `fit`）や、欠損有無自体を特徴量化する `add_indicator=True` が実務・試験の定石です。"
    },
    {
      id: "sc-py2-dataprac-imbalanced-stratified-prauc",
      termId: "f1-score",
      examCodes: ["python-data-practical", "python-data"],
      domain: "不均衡データ・StratifiedKFoldと評価指標選定",
      prompt: "不正決済検知タスクで、正例（不正）が全体の 0.5% しか存在しない極端な不均衡データを扱う。通常の `KFold(shuffle=False)` を使うと正例がほとんど含まれないフォールドが生じ、また「常に正常」と予測するダミーモデルでも正解率（Accuracy）が 99.5% に達した。さらに真陰性（TN）が膨大なため ROC-AUC も高く見えやすい。適切な交差検証分割と評価指標の組み合わせはどれか。",
      choices: [
        "`KFold` の分割数を 2 に減らせば各フォールドの正例数が増え、評価指標には最も直感的な Accuracy を使うのが望ましい",
        "`StratifiedKFold` で各フォールドの正例比率（0.5%）を均等に保ち、膨大な真陰性（TN）に希釈されにくい PR-AUC（Average Precision）や F1 スコア、業務コストに応じた Precision-Recall 曲線上の閾値調整を用いて評価する",
        "学習データだけでなくテストデータにも SMOTE で正例を 50% までオーバーサンプリングしてから Accuracy で評価すれば本来の検知性能が正確に測れる",
        "不均衡データでは再現率（Recall）だけを見れば十分であり、全件を不正と予測して Recall = 1.0 を達成するモデルが最良である"
      ],
      correct: 1,
      explanation: "極端なクラス不均衡データでは、通常の `KFold` はフォールド間で正例比率が偏るため、クラス比率を保持して分割する `StratifiedKFold` が必須です。評価指標としては、Accuracy は多数派予測だけで 99.5% になり無意味で、ROC-AUC も FPR = FP / (FP + TN) の分母に膨大な TN が入るため誤検知が多くても高値になりがちです。TN を使わない Precision と Recall に基づく PR-AUC や F1 スコア、および業務上の見逃し損失と誤検知コストを踏まえた閾値最適化が適切です。なお SMOTE 等のリサンプリングは各 CV フォールドの学習データ内のみに適用し、テスト・検証データには絶対に適用してはいけません。"
    },
    {
      id: "sc-py2-dataprac-timeseries-split-leak",
      termId: "time-series-analysis",
      examCodes: ["python-data-practical"],
      domain: "時系列分析・TimeSeriesSplitと未来リーク防止",
      prompt: "店舗の日次需要予測モデルにラグ特徴量（1日前・7日前売上）と 7 日間移動平均を導入し、ランダムシャッフルした 5 分割 `KFold(shuffle=True)` で LightGBM を評価したところ MAPE 2.1% と高精度が出たが、本番運用では MAPE 18.5% まで悪化した。原因と正しい検証・特徴量生成の設計はどれか。",
      choices: [
        "LightGBM は時系列データに非対応のためであり、ランダム `KFold` のまま線形回帰へ切り替えれば本番 MAPE も 2.1% になる",
        "`KFold(shuffle=False)` に変えれば後ろのフォールドが未来、前のフォールドが過去になるため、1番目のフォールドをテスト・残り2〜5番目を学習に使っても未来リークは起きない",
        "シャッフル `KFold` では本来予測時に知り得ない未来時点のデータを学習に使い過去を予測する未来リークが発生するため精度が過大評価される。また `rolling(7).mean()` をシフトせず計算すると予測対象当日の実績まで特徴量へ混入する。`TimeSeriesSplit` で常に過去→未来の順に検証し、移動平均は `.shift(1).rolling(7).mean()` のように過去値のみで算出する",
        "時系列データではすべての欠損値を `bfill()`（後ろの値で前を埋める後方補完）で埋めた後に `TimeSeriesSplit` を使えば未来リークを完全に防げる"
      ],
      correct: 2,
      explanation: "時系列データにランダム `KFold` や通常 `KFold`（未来のフォールドで学習して過去のフォールドを検証するケースを含む）を適用すると、時間的自己相関を通じて未来の情報が学習側へ漏洩し、検証スコアが実運用より大幅に良く出てしまいます。必ず学習期間が検証期間より常に過去になる `TimeSeriesSplit`（ウォークフォワード検証）を用いるべきです。同様に、移動平均を `rolling(7).mean()` のまま使うと当日 `t` の目的変数を含んでしまうため `.shift(1)` で1期以上ずらした過去値のみで計算し、未来値を使う `bfill()` もリーク源になるため禁止です。"
    },
    {
      id: "sc-py2-dataprac-encoding-onehot-target-leak",
      termId: "one-hot-encoding",
      examCodes: ["python-data-practical", "python-data"],
      domain: "特徴量エンジニアリング・エンコーディングとリーク対策",
      prompt: "名義尺度である「支払方法（4カテゴリ）」をロジスティック回帰へ投入し、高カーディナリティな「郵便番号（15,000カテゴリ）」を勾配ブースティングモデルへ投入したい。前者に `LabelEncoder` を適用し、後者に全データ一括で素朴な Target Encoding（カテゴリ別目的変数平均）を適用した場合の問題点と適切な改善策はどれか。",
      choices: [
        "線形モデルに名義尺度の整数 `LabelEncoder` を入れると `3 > 2 > 1` という偽の大小・距離関係が仮定されてしまうため `OneHotEncoder(handle_unknown=\"ignore\")` を用いる。また全データ一括の Target Encoding は目的変数 `y` が特徴量へリークし希少カテゴリで激しく過学習するため、学習フォールド内で Out-of-Fold（交差フィッティング）かつスムージング付き Target Encoding（scikit-learn の `TargetEncoder` 等）を `Pipeline` 内で適用する",
        "ロジスティック回帰では `OneHotEncoder` を使うとカテゴリ数分だけ必ず過学習するため、名義尺度でも `LabelEncoder` のほうが理論的に優れている",
        "郵便番号（15,000カテゴリ）には常に密行列の `OneHotEncoder(sparse_output=False)` を使うべきであり、Target Encoding はどのような実装でも必ずデータリークになるため実務では使用禁止である",
        "Target Encoding のリークを防ぐには、テストデータ側もテストの正解ラベル `y_test` を使ってカテゴリ平均を別計算すれば解決する"
      ],
      correct: 0,
      explanation: "ロジスティック回帰のような線形モデルでは、順序のない名義カテゴリ（現金・カード・振込など）へ `0, 1, 2, 3` の整数を割り当てると「振込はカードの2倍」といった無意味な数値関係が学習されてしまうため、One-Hot エンコーディング（未知カテゴリ耐性に `handle_unknown=\"ignore\"`）が基本です。一方 15,000 水準の郵便番号を密な One-Hot にすると次元の呪いとメモリ膨張を招きますが、全データ一括の Target Encoding は自身の正解 `y` を使って特徴量を作るため深刻なターゲットリークと希少水準での過学習を引き起こします。交差検証内での Out-of-Fold 計算と全体平均へのスムージングを行う `TargetEncoder` を学習データのみへ `fit` するのが正解です（テスト時に `y_test` は存在しないため使えません）。"
    },
    {
      id: "sc-py2-dataprac-hypothesis-pvalue-bonferroni",
      termId: "multiple-testing-bonferroni",
      examCodes: ["python-data-practical"],
      domain: "統計的仮説検定・p値解釈と多重検定補正",
      prompt: "EC サイトの改善チームが 20 種類の独立した施策について同時に有意水準 α = 0.05 で A/B テスト（仮説検定）を実施したところ、1つの施策で p = 0.03 が得られた。担当者は「p = 0.03 なので新施策が真に効果を持つ確率は 97% あり、0.05 未満なので即リリースすべき」と報告した。この報告に含まれる2つの統計的誤りと適切な補正手法はどれか。",
      choices: [
        "p = 0.03 は「帰無仮説が真である確率が 3%」という正しい解釈だが、20回テストした場合は有意水準を 20 倍の α' = 1.0 へ引き上げて判定すべきである",
        "p 値は「帰無仮説が真のときに今回以上極端なデータが得られる確率」であり「新施策が真である確率が 97%」ではない。また 20 回の多重検定ではすべて無効果でも少なくとも1つ偽陽性（第1種の過誤）が出る確率が `1 - 0.95^20 ≈ 64.2%` へ膨張するため、ボンフェローニ補正（α' = 0.05 / 20 = 0.0025 とし p = 0.03 は棄却不可）や Benjamini-Hochberg 法（FDR 制御）を適用する必要がある",
        "20回の同時検定で増大するのは第2種の過誤（偽陰性）の確率であり、ボンフェローニ補正を行うと検出力（1 - β）が必ず向上する",
        "サンプルサイズをさらに大きくして p 値が 0.05 を下回った瞬間にテストを打ち切れば（Peeking）、多重検定補正なしで第1種の過誤率を 5% 以下に保てる"
      ],
      correct: 1,
      explanation: "頻出する2大誤解を問う重要論点です。第1に、p 値は条件付き確率 `P(データ | 帰無仮説が真)` であって、`P(帰無仮説が真 | データ)` や `1 - p = 97%` で対立仮説が正しい確率ではありません。第2に、α = 0.05 で独立検定を 20 回繰り返すと、全施策に効果がなくてもファミリー全体の偽陽性率（FWER：第1種の過誤が1回以上起きる確率）は `1 - (1 - 0.05)^20 ≈ 64.2%` まで跳ね上がります。ボンフェローニ法（α' = 0.05/20 = 0.0025）では p = 0.03 は有意と言えず、多数検定で検出力低下（第2種の過誤増加）を抑えたい場合は Benjamini-Hochberg 法による FDR 制御を検討します。なお途中覗き見による早期終了（Peeking）も偽陽性率を大幅に悪化させます。"
    },
    {
      id: "sc-py2-dataprac-overfitting-learning-curve-reg",
      termId: "regularization-l1-l2",
      examCodes: ["python-data-practical", "python-data"],
      domain: "過学習診断・学習曲線と正則化（Ridge/Lasso）",
      prompt: "相関の高い 80 個の特徴量を用いた多項式回帰モデルで、学習データの決定係数 R² = 0.99、検証データの R² = 0.52 となった。学習曲線を描くと、学習誤差はほぼ 0 のまま検証誤差との大きな乖離が続いており、データ数を増やすにつれて検証誤差は緩やかに改善傾向にある。この状態に対する診断と最も有効な改善策の組み合わせはどれか。",
      choices: [
        "高バイアス（未学習・アンダーフィッティング）の状態であるため、多項式の次数をさらに上げ、正則化パラメータ α を 0 に近づけて表現力を高める",
        "検証 R² = 0.52 は特徴量不足が原因なので、既存特徴量の高次交互作用項をさらに 200 個追加し、学習データ数を半分に削減する",
        "高バリアンス（過学習・オーバーフィッティング）の状態である。学習データの追加が有効であり、同時に多重共線性のある係数を滑らかに縮小する L2 正則化（Ridge）や不要特徴量の係数を厳密に 0 へ落として変数選択する L1 正則化（Lasso / Elastic Net）の導入、および多項式次数の低減でモデル複雑度を抑える",
        "L2 正則化（Ridge）を適用すると相関の高い特徴量の係数が厳密に 0 になって自動削除され、逆に L1 正則化（Lasso）はすべての係数を 0 にせず均等に縮小する"
      ],
      correct: 2,
      explanation: "学習スコアが極めて高く（R² = 0.99）検証スコアとの乖離が大きい学習曲線は典型的な「高バリアンス（過学習）」です。過学習への対策は、①学習データの増加、②モデル複雑度の削減（多項式次数や不要特徴量の削減）、③正則化の強化です。相関の高い特徴量群の係数を安定的に縮小したい場合は L2 正則化（Ridge）、スパース性を持たせて不要変数の係数を厳密に 0 へ落としたい場合は L1 正則化（Lasso）、両者の折衷は Elastic Net を用います（Ridge と Lasso の性質を取り違えた選択肢や、過学習を悪化させる次数増加・正則化弱化は誤り）。"
    }
  ];

  for (var i = 0; i < DEV_SCENARIOS.length; i++) {
    window.IT_STUDY_SCENARIOS.push(DEV_SCENARIOS[i]);
  }
})();
