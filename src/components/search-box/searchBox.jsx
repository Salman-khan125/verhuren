"use client";
import { useState } from "react";
import { addDays, format } from "date-fns";
import useLocalStorage from "../../hook/UseLocalStorage";
import AutoSuggest from "../../components/autosuggest/AutoSuggest";
import DateRangePicker from "../../components/dateRangepicker/DateRangepicker";
import CounterGroup from "../../components/counter/CounterGroup";
import { Box, Button, Grid } from "@mui/material";

const SearchBox = (props) => {
  const dateDisplayFormat = "MMM dd, yyyy EE";
  const dateValueFormat = "yyyy-MM-dd HH:mm:ss";

  const { query, onSubmit, searchType } = props;
  const { children = 0, adults = 1, room = 1 } = query || {};
  const { checkInDate: startDate, checkOutDate: endDate } = query || {};

  const [destination, setDestination] = useState(query?.destination);
  const [dateRange, setDateRange] = useState(() =>
    setOrGetDefault(startDate, endDate)
  );
  const [options, setOptions] = useState([
    { min: 1, max: 30, name: "adults", label: "Adults", value: adults },
    { min: 0, max: 10, name: "children", label: "Children", value: children },
    { min: 1, max: 30, name: "room", label: "Rooms", value: room },
  ]);
  const [error, setError] = useState();
  const [recentSearch, setRecentSearch] = useLocalStorage("recent-search", []);

  function setOrGetDefault(startDate, endDate) {
    let _startDate = startDate ? new Date(startDate) : new Date();
    let _endDate = endDate ? new Date(endDate) : addDays(new Date(), 5);

    _startDate.setHours(0, 0, 0);
    _startDate = format(_startDate, dateValueFormat);

    _endDate.setHours(0, 0, 0);
    _endDate = format(_endDate, dateValueFormat);

    return { startDate: _startDate, endDate: _endDate };
  }

  const onRangeChange = ({ startDate, endDate }) => {
    setDateRange(setOrGetDefault(startDate, endDate));
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setError();
    if (!searchType) return;

    let searchObj = {};
    if (searchType === "stays") {
      if (!destination) {
        setError("Enter a destination to start searching.");
        return false;
      }

      searchObj = {
        searchType,
        destination,
        checkInDate: dateRange.startDate,
        checkOutDate: dateRange.endDate,
        checkInLabel: format(new Date(dateRange.startDate), dateDisplayFormat),
        checkOutLabel: format(new Date(dateRange.endDate), dateDisplayFormat),
      };

      options.map((_op) => {
        searchObj[_op["name"]] = _op["value"];
        return _op;
      });

      const predicate = (_) => JSON.stringify(searchObj) === JSON.stringify(_);
      if (recentSearch.findIndex(predicate) < 0) {
        recentSearch.unshift(searchObj);
        setRecentSearch(recentSearch.splice(0, 3));
      }
    }
    onSubmit(searchObj);
  };

  return (
    <form
      style={{ display: "flex", justifyContent: "center" }}
      onSubmit={handleSearch}
      noValidate
    >
      {searchType === "stays" && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginY: "2rem",
            border: "2px solid #47a0f1",
            borderRadius: "50px",
            padding: "5px 10px 5px 20px",
            width: "70%",
          }}
        >
          <Grid container spacing={1} alignItems={"center"}>
            <Grid item md={3.5} xs={12}>
              <AutoSuggest
                value={destination}
                onChange={(data) => {
                  setError();
                  setDestination(data);
                }}
              />
              {error && <div className="is-error">{error}</div>}
            </Grid>
            <Grid item md={3.5} xs={12}>
              <DateRangePicker
              sx={{background:"transparent",}}
                dateRange={dateRange}
                dateValueFormat={dateValueFormat}
                dateDisplayFormat={dateDisplayFormat}
                fromLabel="Check-In Date"
                toLabel="Check-Out Date"
                onChange={onRangeChange}
              />
            </Grid>
            <Grid item md={3} xs={12}>
              <CounterGroup options={options} onChange={setOptions} />
            </Grid>
            <Grid item md={2} xs={12}>
              <Button
                sx={{
                  width: "100%",
                  height: 64,
                  background: "#47a0f1",
                  color: "white",
                  textTransform: "capitalize",
                  fontSize: "20px",
                  fontWeight: "500",
                  borderRadius: "50px",
                  "&:hover": {
                    background: "#47a0f1",
                    color: "white",
                  },
                }}
              >
                Search
              </Button>
            </Grid>
          </Grid>
        </Box>
      )}
    </form>
  );
};

export default SearchBox;
