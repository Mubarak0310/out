# BitGuard: AI-Powered Bitcoin Fraud Detection

BitGuard is a sophisticated machine learning system designed to identify and analyze illicit activity within the Bitcoin network. By leveraging graph-based analysis and advanced classification algorithms, BitGuard provides forensic intelligence into transaction risks, network behavior, and suspicious patterns.

## 🚀 Key Features

- **Real-time Risk Prediction**: Predicts the likelihood of a transaction being illicit.
- **3D Network Visualization**: Interactively explore transaction ego-graphs in a stunning 3D environment.
- **Multi-hop Analysis**: Examine the risk profiles of neighboring transactions across multiple hops.
- **Global Risk Overview**: Monitor the overall distribution of safe vs. high-risk transactions.
- **Forensic Intelligence**: Detailed metrics including illicit probability, risk buckets, and degree connectivity.

## 🛠️ Technical Stack

- **Backend**: Flask (Python)
- **Machine Learning**: Scikit-learn, Pandas, NumPy
- **Visualization**: Plotly.js, 3D Graph Neural Network concepts
- **Frontend**: Premium glassmorphic UI with Vanilla CSS

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd "bit coin"
   ```

2. **Set up Virtual Environment**:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Application**:
   ```bash
   python app.py
   ```

## 🖥️ Usage

1. Open your browser and navigate to `http://127.0.0.1:5000`.
2. Enter a **Transaction ID** (e.g., `78144215`).
3. Adjust the **Hops** and **Max Nodes** to control the visualization depth.
4. Click **Analyze** to generate the risk report and 3D graph.

## 📊 Sample Data for Testing

To test the application, you can use the following Transaction IDs from the Elliptic Dataset:

### 🔴 High-Risk / Illicit Transactions
These transactions were flagged as illicit in the dataset:
- `230389796`
- `232947878`
- `232629023`
- `17387772`
- `16754007`

### 🟢 Low-Risk / Licit Transactions
These transactions represent standard network activity:
- `232438397`
- `232029206`
- `232344069`
- `27553029`
- `3881097`

---

*Developed with ❤️ for Bitcoin Security and Forensic Analysis.*
230389796
17387772
232947878
16754007
---LICIT---
232438397
232029206
232344069
27553029
3881097