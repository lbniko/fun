export default async function Test() {
    const response = await fetch("https://suli.ejg.hu/intranet/szulkuk/szulkuk.php", {
    "credentials": "omit",
    "headers": {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:158.0) Gecko/20100101 Firefox/158.0",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Content-Type": "application/x-www-form-urlencoded",
        "Sec-GPC": "1",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Priority": "u=0, i"
    },
    "body": "EMAIL=0&DIAKKOD=2025C23EJG948&OMKOD=06948&orarend=V%E1laszt",
    "method": "POST",
    "mode": "cors"
});
console.log(response)
}