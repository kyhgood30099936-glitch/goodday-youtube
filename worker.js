const CHANNEL_ID = "UCXU87rI3y8ufv96GoFjoXAA";

export default {
  async fetch(request) {
    try {
      const rssUrl =
        `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

      const rss = await fetch(rssUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });

      if (!rss.ok) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "RSS 가져오기 실패"
          }),
          {
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*"
            }
          }
        );
      }

      const xml = await rss.text();

      const videos = [];

      const entries = xml.split("<entry>").slice(1);

      for (const entry of entries) {

        const title =
          entry.match(/<title>(.*?)<\/title>/s)?.[1] || "";

        const videoId =
          entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] || "";

        const published =
          entry.match(/<published>(.*?)<\/published>/)?.[1] || "";

        videos.push({
          title,
          videoId,
          published,
          thumbnail:
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          url:
            `https://www.youtube.com/watch?v=${videoId}`
        });

      }

      return new Response(
        JSON.stringify(videos),
        {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
          }
        }
      );

    } catch (e) {

      return new Response(
        JSON.stringify({
          success:false,
          error:e.toString()
        }),
        {
          headers:{
            "Content-Type":"application/json",
            "Access-Control-Allow-Origin":"*"
          }
        }
      );

    }
  }
}
