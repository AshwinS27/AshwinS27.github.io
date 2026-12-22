---
name: Da-TRASH
tools: [Python, PyTorch, CV, Robotics]
image: https://user-images.githubusercontent.com/29879582/233763529-394bc13c-1d6d-41c0-9b65-3e5a3866b00c.png
description: Depth-appended Tabletop Recycling Algorithm for Segmenting Havoc
order: 1
featured: true
image_fit: contain
report: https://github.com/schefferac2020/Da-TRASH/blob/main/Da-TRASH_final_report.pdf
code: https://github.com/schefferac2020/Da-TRASH
---
<figure><img src="/assets/da-trash/arch.webp" alt="Da-TRASH network architecture diagram" loading="lazy"></figure>


## Abstract

In this work, we set out to reproduce and build upon the results presented in [Learning RGB-D Feature Embeddings for Unseen Object Instance Segmentation (Xiang et al., 2021)](https://proceedings.mlr.press/v155/xiang21a/xiang21a.pdf). This previous work makes use of deep learning and non-photorealistic, synthetic RGB + Depth data to produce surprisingly accurate *instance segmentation masks for previously unseen objects*. In this report, our team validates the previously published results that suggested combining RGB and depth feature vectors elementwise is most effective for the task of unseen object instance segmentation (UOIS). Additionally, our team extends upon previous work by adapting the existing UOIS model such that it can perform segmentation on RGB-only images. By fusing the RGB-only input images with output from a monocular depth estimation sub-network, our proposed ***Da-TRASH*** model is able to operate in environments and on robotic platforms where depth sensors are inadequate or unavailable. Thus, this project enables unseen object instance segmentation to be applicable in a broader range of robotic use cases. The proposed *Da-TRASH* model is validated on real-world trash segmentation datasets and results demonstrate the model achieves improved segmentation accuracy over existing models when depth data is unavailable.




## Experiments

The proposed *Da-TRASH* pipeline is validated on multiple real-world datasets for both its qualitative and quantitative UOIS accuracy. First, the segmentation accuracy of *Da-TRASH* is qualitatively evaluated on examples from the [ZeroWaste dataset (Bashkirova et al., 2021)](https://arxiv.org/abs/2106.02740) as shown in the following figure:

<figure><img src="/assets/da-trash/qualitative-1.webp" alt="Da-TRASH segmentation results on cluttered recycling scenes" loading="lazy"></figure>

This result demonstrates promising performance by *Da-TRASH* for segmenting previously unseen objects from an extremely cluttered scene representative of recycling facilities. More details and examples are included in [the full text](https://github.com/schefferac2020/Da-TRASH/blob/main/Da-TRASH_final_report.pdf).

Based on the observed qualitative segmentation results, we next set out to establish how the accuracy of *Da-TRASH* compares to an RGB-only baseline, which does not use estimated depth for producing segmentation output. To perform this comparison, the [Object Segmentation Database (Richtsfeld et al., 2012)](https://www.acin.tuwien.ac.at/en/vision-for-robotics/software-tools/osd/) was chosen as it includes segmentation labels that can be used for quantitative evaluation. Results from this comparison are included in the following table, showing *Da-TRASH* has improved accuracy according to the F1-score, over an RGB-only baseline and a depth-only baseline:

<figure><img src="/assets/da-trash/table.ii.webp" alt="Table comparing segmentation accuracy of Da-TRASH with RGB-only and depth-only baselines" loading="lazy"></figure>

Moreover, qualitative results from this Object Segmentation Dataset are included below:

<figure><img src="/assets/da-trash/qualitative-2.webp" alt="Da-TRASH segmentation results on the Object Segmentation Database" loading="lazy"></figure>

For additional details and experimental results, the reader is referred to [the full project report](https://github.com/schefferac2020/Da-TRASH/blob/main/Da-TRASH_final_report.pdf).



## Citation

If you found our work helpful, consider citing it with the following BibTeX reference:

```
@article{saxena2023da-trash,
  title = {Da-TRASH: Depth-appended Tabletop Recycling Algorithm for Segmenting Havoc},
  author = {Saxena, Ashwin and Scheffer, Andrew},
  year = {2023}
}
```


## Contact

If you have any questions, feel free to [contact us](mailto:saxenaashwin27@gmail.com?cc=drewskis@umich.edu).