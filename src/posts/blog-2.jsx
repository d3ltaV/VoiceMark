export const meta = {
  slug: 'first-stories',
  title: 'Blog 2: First Stories',
  date: 'December 14, 2026',
  cover: 'alyssa-portrait.webp',
  excerpt:
    "Our first tote bag order goes into production, two interviews reveal how stigma silences women, and we share the first pieces of VoiceMark art."
}

export function Body() {
  const base = import.meta.env.BASE_URL
  return (
    <>
      <section className="blog-section">
        <h2>Our Mission &amp; Manufacturing Tote Bags</h2>
        <p>
          Since first sharing our social enterprise, VoiceMark, with the world, we have continued
          working with our manufacturer and learned about different individuals' experiences. Our
          goal is to highlight stories that often go unheard through art printed on sustainable
          merchandise and through articles on our website.
        </p>
        <p>
          A crucial part of achieving this mission is creating hemp tote bags. We placed a hemp
          order from EnviroTextiles and shipped it to ATS Manufacturing, a local manufacturing
          company. We ordered 2 yards of 12oz hemp, a medium-heavy canvas, which is an ideal
          weight for creating usable, everyday bags that are sturdy and not too heavy. We also
          provided details on our product: we will be creating a 17-inch-tall, 15-inch-wide,
          4-inch-deep bag with two interior slip pockets. These pockets will be 6 inches wide and
          7 inches deep. This makes it suitable for everyday use! Soon, we will work with ATS to
          complete the manufacturing of this bag.
        </p>
      </section>

      <section className="blog-section">
        <h2>Collecting Stories &amp; Exploring Art</h2>
        <p>
          Furthermore, we have conducted two interviews. The first was with Mal Petty, the
          Community Organizer of the Resilience Center of Franklin County (formerly known as the
          New England Learning Center for Women in Transition, or NELCWIT).
        </p>

        <div className="blog-figure-row">
          <figure className="blog-figure blog-figure-portrait">
            <img src={`${base}mal-petty.webp`} alt="Mal Petty, Community Organizer at the Resilience Center of Franklin County." />
            <figcaption>Mal Petty, Resilience Center of Franklin County</figcaption>
          </figure>
          <figure className="blog-figure blog-figure-logo">
            <img src={`${base}resilience-center.png`} alt="Logo of the Resilience Center of Franklin County." />
          </figure>
        </div>

        <p>
          The Resilience Center is a 24/7 hotline that provides all types of support for people
          who have experienced domestic violence. This is an issue that particularly affects
          women: in the United States, over 1 in 3 women, or 43.5 million women, have suffered
          sexual or physical (including stalking) violence by an intimate partner in their
          lifetimes. Data also suggests that 1 in 5 homicide victims is killed by an intimate
          partner, and that over half of female homicide victims are killed by a current or
          former male intimate partner.
        </p>
        <p>
          Despite this horrifying reality, there is still a lot of social stigma that silences
          victims&mdash;as this stigma leads to fear of reporting&mdash;and not enough legal
          support. The Resilience Center works to address these issues, providing free
          counseling, advocacy, resources, and other support services, such as helping victims
          find shelter. Mal particularly emphasized how people may struggle more in rural
          Franklin County due to accessibility, transportation, and financial barriers.
          Therefore, domestic violence is entangled in various other systemic issues, and it is
          everyone's responsibility to be aware of it. A more detailed description of their story
          will be available soon!
        </p>

        <p>
          We also conducted an interview with Alyssa Hunt. Alyssa is the Executive Director of
          Collaborative Resolutions Group (CRG), a non-profit in Greenfield. CRG provides
          mediation services, allowing people to access professional mediators and negotiate
          solutions without bringing conflicts to court. CRG also focuses on restorative justice
          rooted in Indigenous practices: their process traces back to the Tlingit tribe in the
          Yukon Territory.
        </p>
        <p>
          But previously, Alyssa worked at the Alice Paul Center for Gender Justice. She
          recounted her inspiring journey facing discrimination in healthcare. Since childhood,
          she has dealt with endometriosis, and she also has an undiagnosed autoimmune disease.
          However, doctors have frequently told her she was exaggerating her pain and given her
          medicine without addressing her concerns. Her experience is a part of a larger,
          systemic issue. In fact, studies have found that 93% of women face dismissal when
          seeing a doctor. Additionally, research on issues such as autoimmune disorders is
          significantly underfunded. Alyssa particularly encourages people to vote and work
          toward a more equitable world, and more about her journey will be posted on our
          website soon.
        </p>
        <p>
          We are also currently working with Alyssa to continue reaching out to more women who
          have faced discrimination in healthcare. In the coming weeks, we will aim to conduct
          more interviews.
        </p>

        <p>
          We have also started creating artwork to disseminate these messages and highlight
          female experiences. However, we are still currently in the experimental phase of this
          process. Displayed below are some of the pieces we have completed. The portrait is a
          depiction of Alyssa Hunt. The woman in the black dress is a reinterpretation of the
          &ldquo;Portrait of Madame X&rdquo; by John Singer Sargent, and the flower is a
          reinterpretation of Georgia O&rsquo;Keeffe&rsquo;s work. The horror art aims to
          illustrate the discrimination women often face when seeking medical help. We will
          continue to create more artworks, balancing provocative messaging with aesthetic
          visuals.
        </p>

        <div className="blog-art-grid">
          <figure className="blog-figure">
            <img src={`${base}alyssa-portrait.webp`} alt="Painted portrait of Alyssa Hunt with wings, holding a stethoscope." />
            <figcaption>Portrait of Alyssa Hunt</figcaption>
          </figure>
          <figure className="blog-figure">
            <img src={`${base}madame-x.webp`} alt="Reinterpretation of John Singer Sargent's Portrait of Madame X with chains added across her body." />
            <figcaption>After John Singer Sargent, &ldquo;Portrait of Madame X&rdquo;</figcaption>
          </figure>
          <figure className="blog-figure">
            <img src={`${base}okeeffe-flower.webp`} alt="Reinterpretation of a Georgia O'Keeffe flower overlaid with barbed wire." />
            <figcaption>After Georgia O&rsquo;Keeffe</figcaption>
          </figure>
          <figure className="blog-figure">
            <img src={`${base}horror-medical.webp`} alt="Horror artwork of a woman's face stitched shut while gloved hands reach for her." />
            <figcaption>On dismissal in medical care</figcaption>
          </figure>
        </div>
      </section>

      <section className="blog-section">
        <h2>Upcoming Activities</h2>
        <p>
          In the near future, we will continue building a platform that raises awareness about
          the challenges women face, sharing them with the world. We will complete the
          manufacturing of a tote bag with ATS Manufacturing after sorting out the finances.
          Simultaneously, we will work to complete an art piece that is both provocative and
          that customers find satisfying. After producing more, we will conduct a survey to
          understand what people want to have on their tote bags. We will then partner with
          Printify, a print-on-demand service, to print this piece as well as a QR code on
          fabric that will be stitched to the hemp bag. This bag will thereby allow customers
          to access our website, which will host interviewees' stories. Finally, we will
          complete the development of our website, which will allow people to place orders. We
          will market VoiceMark to the NMH community and alumni network.
        </p>
      </section>

      <section className="blog-section blog-sources">
        <h2>Sources</h2>
        <ul>
          <li>
            CDC. (2024, May 16). <em>About intimate partner violence.</em> Intimate Partner
            Violence Prevention.{' '}
            <a href="https://www.cdc.gov/intimate-partner-violence/about/index.html" target="_blank" rel="noreferrer">cdc.gov</a>
          </li>
          <li>
            County, F. (2019). <em>Resilience Center of Franklin County.</em>{' '}
            <a href="https://www.rcfcma.org" target="_blank" rel="noreferrer">rcfcma.org</a>
          </li>
          <li>
            <em>Domestic violence | The Justice Gap Report.</em> (2022, March 2). The Justice
            Gap Report.{' '}
            <a href="https://justicegap.lsc.gov/resource/domestic-violence/" target="_blank" rel="noreferrer">justicegap.lsc.gov</a>
          </li>
          <li>
            Patrick, W. L. (2018, April 9). <em>How social stigma silences domestic violence
            victims.</em> Psychology Today.{' '}
            <a href="https://www.psychologytoday.com/us/blog/why-bad-looks-good/201804/how-social-stigma-silences-domestic-violence-victims" target="_blank" rel="noreferrer">psychologytoday.com</a>
          </li>
          <li>
            Trachman, S. B. (2025, July 27). <em>Women's health concerns are still more often
            dismissed.</em> Psychology Today.{' '}
            <a href="https://www.psychologytoday.com/us/blog/its-not-just-in-your-head/202507/shes-not-imagining-it-the-continuing-medical-dismissal-of" target="_blank" rel="noreferrer">psychologytoday.com</a>
          </li>
        </ul>
      </section>
    </>
  )
}
