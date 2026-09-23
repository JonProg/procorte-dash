export function createBookingStartAt(
    date: string,
    time: string,
    timezone: string,
) {
    const [year, month, day] =
        date.split("-").map(Number);

    const [hour, minute] =
        time.split(":").map(Number);

    // Primeiro criamos um "UTC de referência"
    // usando os mesmos números da data/horário escolhidos.
    const referenceUtc =
        Date.UTC(
            year,
            month - 1,
            day,
            hour,
            minute,
        );

    const formatter =
        new Intl.DateTimeFormat(
            "en-US",
            {
                timeZone: timezone,
                timeZoneName:
                    "longOffset",
            },
        );

    const parts =
        formatter.formatToParts(
            new Date(referenceUtc),
        );

    const timeZoneName =
        parts.find(
            (part) =>
                part.type ===
                "timeZoneName",
        )?.value ?? "GMT";

    const match =
        timeZoneName.match(
            /GMT([+-])(\d{2}):?(\d{2})?/,
        );

    let offsetMinutes = 0;

    if (match) {
        const sign =
            match[1] === "+"
                ? 1
                : -1;

        const hours =
            Number(match[2]);

        const minutes =
            Number(
                match[3] ?? "0",
            );

        offsetMinutes =
            sign *
            (hours * 60 + minutes);
    }

    const timestamp =
        referenceUtc -
        offsetMinutes * 60_000;

    return new Date(
        timestamp,
    ).toISOString();
}