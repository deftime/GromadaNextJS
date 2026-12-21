type ErrorProps = {
  text: string,
}

export function ErrorSection({ text }: ErrorProps) {

  return (
    <section className="text-[15px] md:text-[20px] font-semibold text-center text-[grey] px-5 py-20 bg-[#00FFDB]/10 md:px-12.5 md:py-24">
      {text}
    </section>
  )
}