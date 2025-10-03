import React, { useState } from 'react';
import InteractiveMap from '../components/InteractiveMap';
import InfoPanel from '../components/InfoPanel';
import ReportForm from '../components/ReportForm';
import { mockBackendApiCall } from '../api/mockApi';
import styles from './ReportPage.module.css';

const ReportPage = () => {
  const [plotData, setPlotData] = useState(null);
  const [permitResult, setPermitResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDataFetch = async (data) => {
    setIsLoading(true);
    setPlotData(data);
    setPermitResult(null); // Clear previous results

    if (data && !data.error) {
        const result = await mockBackendApiCall(data);
        setPermitResult(result);
    }
    setIsLoading(false);
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.contentGrid}>
        <div className={styles.mapColumn}>
          <InteractiveMap onDataFetch={handleDataFetch} />
        </div>
        
        <div className={styles.analysisColumn}>
          <InfoPanel plotData={plotData} permitResult={permitResult} isLoading={isLoading} />
          <ReportForm plotData={plotData} />
        </div>
      </div>
    </div>
  );
};

export default ReportPage;