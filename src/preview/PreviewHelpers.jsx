export function renderBulletList(text, maxLeadLength = 40) {
    return text
        .split('\n')
        .filter((line) => line.trim())
        .map((line, index) => {
            const colonIndex = line.indexOf(':');
            if (colonIndex >= 0 && colonIndex < maxLeadLength) {
                return (
                    <li key={index}>
                        <strong>{line.slice(0, colonIndex + 1)}</strong>
                        {line.slice(colonIndex + 1)}
                    </li>
                );
            }
            return <li key={index}>{line}</li>;
        });
}
