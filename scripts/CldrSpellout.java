import com.ibm.icu.text.RuleBasedNumberFormat;
import com.ibm.icu.util.LocaleData;
import com.ibm.icu.util.ULocale;
import com.ibm.icu.util.VersionInfo;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Set;

class CldrSpellout {
  private static String rule(Set<String> available, String... candidates) {
    return Arrays.stream(candidates).filter(available::contains).findFirst().orElse("");
  }

  public static void main(String[] args) throws Exception {
    if (!VersionInfo.ICU_VERSION.equals(VersionInfo.getInstance(79, 1)) ||
        !LocaleData.getCLDRVersion().equals(VersionInfo.getInstance(49))) {
      throw new IllegalArgumentException("The benchmark requires ICU4J 79.1 with CLDR 49.");
    }

    // ICU can use the machine's default language when the requested language has no spell-out data.
    ULocale.setDefault(ULocale.ROOT);
    var input = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
    var output = new PrintWriter(System.out, true, StandardCharsets.UTF_8);
    var values = Arrays.stream(input.readLine().split(" ")).mapToLong(Long::parseLong).toArray();
    for (String request : args) {
      var parts = request.split(":", -1);
      var tag = parts[0];
      var requested = ULocale.forLanguageTag(tag);
      var formatter = new RuleBasedNumberFormat(requested, RuleBasedNumberFormat.SPELLOUT);
      var actual = formatter.getLocale(ULocale.ACTUAL_LOCALE);
      var sameLanguage = requested.getLanguage().equals(actual.getLanguage());
      var available = sameLanguage ? Set.of(formatter.getRuleSetNames()) : Set.<String>of();
      var cardinal = rule(available, "%spellout-cardinal", "%spellout-numbering");
      var ordinal = rule(available, "%spellout-ordinal", parts[1]);
      for (var form : new String[] {"cardinal", "ordinal"}) {
        var rule = form.equals("cardinal") ? cardinal : ordinal;
        var profile = String.join("\t", tag, form, sameLanguage ? actual.toLanguageTag() : "", rule);
        if (rule.isEmpty()) {
          output.println(profile + "\t\t");
        } else {
          for (long value : values) {
            output.println(profile + "\t" + value + "\t" + formatter.format(value, rule));
          }
        }
      }
    }
  }
}
