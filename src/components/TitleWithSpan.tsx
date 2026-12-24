type SpanProps = {
  title: string,
  spanClasses?: string,
}

// Компонент, который в строке оборачивает в SPAN слова, выделенные звездочками *
// Возвращает чистую строку (ReactNode) БЕЗ каких либо тегов-оберток
// Переданные стили применяются к выделенным словам

export function TitleWithSpan({ title, spanClasses }: SpanProps ) {
  const prepareTitle = title.split(/(\*[^*]+\*)/g);

  return (
    <>
      {prepareTitle.map((part, i) =>
        i % 2 === 1 ? <span key={i} {...spanClasses && {className: spanClasses}}>{part.slice(1, -1)}</span> : part
      )}
    </>
  )
}