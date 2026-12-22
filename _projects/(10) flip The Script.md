---
name: "fLip The Script"
tools: [Python, LLM]
description: Leveraging Language Models for Lip Reading
image: /images/viseme.png
order: 10
image_fit: contain
---
Lip reading is a crucial aspect of communication, especially in noisy environments. This project proposes a novel lip-reading system that utilizes large language models (LLMs) to predict likely spoken sentences by decoding sub-word "viseme" sequences. The system outperforms a greedy decoding scheme and motivates future work incorporating textual priors into lip reading systems.

Here's our poster:

<figure><img src="/images/flipTheScript.png" alt="Research poster for fLip the Script" loading="lazy"></figure>

## Methodology ##
The proposed lip reading system comprises a Viseme Prediction Network (VPN) and a Word Alignment Module (WAM). The VPN identifies visemes using a 3D CNN, trained on a new dataset created by the team. The WAM constructs sentences using a large language model (GPT-2) through guided beam search.

## Results ##
The VPN achieved a 62.1% accuracy and a Macro F1-score of 0.529. The confusion matrix revealed challenges in distinguishing certain viseme classes.
Comparative performance between the Greedy Match algorithm and the proposed LLM Beam approach showed superior results for the latter in Word Error Rate across various Viseme Error Rates.

Our overall pipeline is split among two GitHub repos and a Python notebook
1. [Pre-processing for the video data](https://github.com/schefferac2020/LipReading)
2. [The Viseme Prediction Network](https://github.com/ChristianForeman/VPN)
3. A notebook for the beam search
