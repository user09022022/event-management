function Metrics({ totalCapacity, totalRevenue }) {
  return (
    <div className="metrics-box p-3 rounded border d-flex gap-4">
      <div>
        <div className="small text-uppercase text-secondary fw-bold">Total Capacity</div>
        <div className="fs-5 fw-bold text-dark">{totalCapacity.toLocaleString()} Seats</div>
      </div>
      <div className="border-start ps-4">
        <div className="small text-uppercase text-secondary fw-bold">Potential Revenue</div>
        <div className="fs-5 fw-bold text-success">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
      </div>
    </div>
  );
}

export default Metrics;
