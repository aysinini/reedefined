"""Collect geocentric apparent ecliptic longitude from NASA JPL Horizons.
Usage: python3 scripts/fetch-ephemeris.py 2027-02
Standard library only. Raw data is not a verified publication-ready transit list.
"""
import calendar
import csv
import datetime as dt
import json
import pathlib
import sys
import urllib.parse
import urllib.request

BODIES = {"Sun":"10","Moon":"301","Mercury":"199","Venus":"299","Mars":"499","Jupiter":"599","Saturn":"699","Uranus":"799","Neptune":"899","Pluto":"999","Chiron":"2060;"}
def collect(month):
    start=dt.date.fromisoformat(month+"-01")
    end=start.replace(day=calendar.monthrange(start.year,start.month)[1])+dt.timedelta(days=1)
    output={"month":month,"source":"NASA JPL Horizons","frame":"geocentric apparent ecliptic of date","step":"6 hours","bodies":{}}
    for name,body in BODIES.items():
        params={"format":"json","COMMAND":f"'{body}'","CENTER":"'500@399'","EPHEM_TYPE":"'OBSERVER'","START_TIME":f"'{start}'","STOP_TIME":f"'{end}'","STEP_SIZE":"'6 h'","QUANTITIES":"'31'","CSV_FORMAT":"'YES'","TIME_DIGITS":"'MINUTES'"}
        url="https://ssd.jpl.nasa.gov/api/horizons.api?"+urllib.parse.urlencode(params)
        with urllib.request.urlopen(url,timeout=90) as response:
            data=json.load(response)
        raw=data.get("result","")
        if "$$SOE" not in raw or "$$EOE" not in raw:
            raise RuntimeError(f"Horizons failed for {name}: {raw[:500]}")
        header=raw.split("$$SOE")[0]
        if "ObsEcLon" not in header:
            raise RuntimeError(f"Unexpected longitude column for {name}")
        rows=[]
        for row in csv.reader(raw.split("$$SOE")[1].split("$$EOE")[0].strip().splitlines()):
            values=[v.strip() for v in row]
            numeric=[v for v in values[1:] if v and v not in ("*","m","n","t","C","N","A")]
            try:
                lon,lat=map(float,numeric[-2:])
            except (ValueError,IndexError):
                raise RuntimeError(f"Unexpected row for {name}: {row}")
            if not 0<=lon<360 or not -90<=lat<=90:
                raise RuntimeError("Invalid coordinates")
            rows.append({"utc":values[0],"longitude":lon,"latitude":lat})
        if len(rows)!=(end-start).days*4+1:
            raise RuntimeError(f"Incomplete data for {name}: {len(rows)}")
        output["bodies"][name]={"query":url,"samples":rows}
    return output

if __name__=="__main__":
    month=sys.argv[1]
    result=collect(month)
    path=pathlib.Path("ephemeris")/(month+".json")
    path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(result,indent=2),encoding="utf-8")
    print(path)
