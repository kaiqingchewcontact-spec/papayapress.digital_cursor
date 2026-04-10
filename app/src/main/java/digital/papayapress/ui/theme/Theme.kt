package digital.papayapress.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val LightColors = lightColorScheme(
    primary = PapayaSeed,
    onPrimary = Color(0xFFFFFFFF),
    primaryContainer = Color(0xFFFFDAD4),
    onPrimaryContainer = Color(0xFF410001),
    secondary = PapayaAccent,
    onSecondary = Color(0xFFFFFFFF),
    tertiary = PapayaDark,
    onTertiary = Color(0xFFFFFFFF),
    background = PapayaSurface,
    onBackground = PapayaDark,
    surface = PapayaSurface,
    onSurface = PapayaDark,
    surfaceVariant = Color(0xFFF5DED8),
    onSurfaceVariant = Color(0xFF534340),
)

private val DarkColors = darkColorScheme(
    primary = Color(0xFFFFB4A8),
    onPrimary = Color(0xFF690100),
    primaryContainer = Color(0xFF930006),
    onPrimaryContainer = Color(0xFFFFDAD4),
    secondary = PapayaAccent,
    onSecondary = Color(0xFF003828),
    background = PapayaSurfaceDark,
    onBackground = Color(0xFFF1DED9),
    surface = PapayaSurfaceDark,
    onSurface = Color(0xFFF1DED9),
    surfaceVariant = Color(0xFF534340),
    onSurfaceVariant = Color(0xFFD8C2BC),
)

@Composable
fun PapayaPressTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val colorScheme = if (darkTheme) DarkColors else LightColors

    MaterialTheme(
        colorScheme = colorScheme,
        typography = PapayaTypography,
        content = content,
    )
}
