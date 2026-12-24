import Image, { type StaticImageData } from "next/image";

type Member = {
  name: string;
  text: string;
  photo: StaticImageData | null;
  initials: string;
  href: string | null;
  linkLabel: string;
  /** Language of the quote, when it is not the one of the page */
  lang?: string;
};

export function TeamGrid({ members }: { members: Member[] }) {
  return (
    <ul className="eq">
      {members.map((member) => (
        <li key={member.name}>
          {member.photo ? (
            <Image src={member.photo} alt="" sizes="(max-width: 700px) 50vw, 220px" />
          ) : (
            <div className="eq-ini" aria-hidden="true">
              {member.initials}
            </div>
          )}
          <h3>{member.name}</h3>
          {member.text ? <p lang={member.lang}>{member.text}</p> : null}
          {member.href ? (
            <a
              className="link"
              href={member.href}
              target="_blank"
              rel="noopener"
              aria-label={`${member.linkLabel}: ${member.name}`}
            >
              {member.linkLabel}
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
