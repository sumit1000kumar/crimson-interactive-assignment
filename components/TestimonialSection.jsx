const testimonials = [
  {
    institution: "千葉大学大学院理学研究院",
    name: "泉　康雄　教授",
    image: "/testimonial-img-1.png",
  },
  {
    institution: "総合研究大学院大学",
    name: "久堀　徹先生",
    image: "/testimonial-img-2.png",
  },
  {
    institution: "日本大学文理学部社会学科",
    name: "石岡丈昇　教授",
    image: "/testimonial-img-3.png",
  },
];

export default function UserVoiceSection(props) {

  const onPlay = props.onPlay;

  return (
    <section className="mx-auto max-w-[760px] px-[16px] pb-14 pt-10 md:px-6">

      <h2 className="text-center text-2xl font-bold text-gray-900 md:text-[26px]">
        エナゴご利用者の声
      </h2>

      <p className="mx-auto mt-3 max-w-[540px] text-center text-sm leading-6 text-gray-600">
        「ハズレがない」「信頼できる」 エナゴをご利用いただいた研究者のご感想を約2分30秒の動画でお聞きください。
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
        
        <div>
          <button
            type="button"
            onClick={onPlay}
            aria-label="ご利用者インタビュー動画を再生する"
            className="group relative flex w-full"
          >

            {testimonials.map((person, index) => {
              const imgSrc = person.image;

              return (
                <div key={index} className="relative h-[220px] flex-1 md:h-[300px]">
                  <img
                    src={imgSrc}
                    alt="img"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}

            <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <img
                src="/play-btn.png"
                alt="play"
                className="h-12 w-12 transition group-hover:scale-105 md:h-14 md:w-14"
              />
            </span>

          </button>
        </div>

      </div>
    </section>
  );
}