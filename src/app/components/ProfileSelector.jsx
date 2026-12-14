import Link from "next/link";

export default function ProfileSelector({ profiles }) {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold text-ink">
        Who's watching?
      </h1>

      <p className="mt-2 text-muted">
        Choose your little film diary.
      </p>

      <div className="mt-10 flex flex-wrap
                      justify-center gap-6">

        {profiles.map(profile => (
          <Link
            key={profile.id}
            href={`/profile/${profile.id}`}
            className="group"
          >
            <div className="grid h-28 w-28
                            place-items-center
                            rounded-2xl bg-lavender
                            text-4xl transition
                            group-hover:scale-105">
              {profile.username[0].toUpperCase()}
            </div>

            <p className="mt-3 font-medium">
              {profile.username}
            </p>
          </Link>
        ))}

      </div>
    </section>
  );
}

