from flask import Flask, render_template, request, jsonify
import json
from inference import (
    predict_tx,
    plot_3d_tx_ego,
    neighbor_risk_distribution,
    overall_risk_distribution,
    ego_risk_distribution,
)

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/global_risk")
def get_global_risk():
    try:
        counts = overall_risk_distribution()
        return jsonify({"success": True, "data": counts})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})

@app.route("/api/analyze/<txid>")
def analyze_tx(txid):
    try:
        # Get query params
        hops = int(request.args.get('hops', 2))
        max_nodes = int(request.args.get('max_nodes', 400))
        
        # 1. Basic Stats
        info = predict_tx(txid)
        
        # 2. Ego Risk
        ego_counts = ego_risk_distribution(txid, hops=hops, max_nodes=max_nodes)
        
        # 3. Neighbor Risk
        nb_counts = neighbor_risk_distribution(txid)
        
        # 4. 3D Plot Data (as JSON string from Plotly)
        fig = plot_3d_tx_ego(txid, hops=hops, max_nodes=max_nodes)
        fig_json = fig.to_json()
        
        return jsonify({
            "success": True,
            "data": {
                "info": info,
                "ego_counts": ego_counts,
                "nb_counts": nb_counts,
                "plot_json": json.loads(fig_json)
            }
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})

if __name__ == "__main__":
    app.run(debug=True, port=5000)