/* ============================================================================
   Deep Learning — Standalone Practice (234 Qs) & Mock Exam (42 Qs) Module
   Lazy-loaded on demand when entering DL Practice or DL Mock Exam.
   100% verbatim questions, options, rationales, and model answers.
   ============================================================================ */
(function () {
  'use strict';

  const D = [
    {
      t: 'Week 1: Introduction',
      s: 'DL is a subset of ML, which is a subset of AI. Milestones: 1943 McCulloch–Pitts, 1958 Perceptron, 1969 Minsky–Papert, 1986 backpropagation, 1989–98 LeNet, 2006 deep belief networks, 2012 AlexNet. Success rests on data, compute and algorithms. Small tabular data often favours classical ML.',
      m: `Which model did McCulloch and Pitts propose in 1943?|A formal neuron model|The backpropagation algorithm|A convolutional network|A deep belief network
Who introduced the Perceptron in 1958?|Rosenblatt|Minsky|Hinton|LeCun
What did AlexNet do in 2012?|Won the ImageNet competition by a large margin|Introduced the first formal neuron|Proved the XOR limitation|Introduced the ADALINE rule
LeNet is best known for|Digit recognition with convolutional networks|Machine translation with Transformers|Protein structure prediction|Clustering with competitive learning
Which work reignited interest in deep architectures in 2006?|Hinton's deep belief networks|Rosenblatt's perceptron|Widrow's ADALINE|LeCun's LeNet
Why do GPUs suit neural networks?|They run many matrix operations in parallel|They remove the need for training data|They choose hyperparameters automatically|They guarantee a global minimum
Which is an algorithmic innovation that helped train deeper networks?|Batch normalization|Larger hard disks|Faster internet|Graphics rendering
For 800 rows of tabular data, a sensible first choice is|A gradient-boosted tree or linear model|A very deep Transformer|A large generative model|A 100-layer CNN
Which data is unstructured?|Audio recordings|A table of salaries|A spreadsheet of grades|A list of product prices
Which tools are used throughout the course?|Python, NumPy, PyTorch and Colab|Java, Spring and MySQL|MATLAB and Simulink only|R and SPSS only`,
      f: `Every machine learning system is a deep learning system.|F|DL is only a subset of ML.
The history of deep learning includes at least two AI winters.|T|
Backpropagation was popularized in 1986 by Rumelhart, Hinton and Williams.|T|
Deep learning is always better than classical ML.|F|Small structured data often favours classical ML.
TPUs are specialized hardware that followed GPUs.|T|
Deep learning learns representations directly from raw data.|T|`,
      e: `Give three conditions under which deep learning tends to outperform classical methods.|Abundant data; unstructured inputs (images, audio, text, signals); a highly non-linear input-output relationship.
Explain how data, compute and algorithms together explain the success of deep learning.|Internet-scale datasets give examples; GPUs/TPUs train large models in practical time; ReLU, dropout, batch normalization and better initialization make deep training reliable.`,
      p: `A bank has 2,000 customer records with 12 numeric columns and must explain each decision. Would you use a deep network? Justify.|Prefer classical ML (linear model or boosted trees): small tabular data, faster training and easier interpretation.
Choose an application and classify it on data volume, structure and non-linearity.|Example: X-ray diagnosis uses large image sets, unstructured data and a highly non-linear mapping, so DL fits.`
    },
    {
      t: 'Week 2: Foundations',
      s: 'Supervised systems have a dataset, model, loss, optimizer and evaluation. MSE suits regression, cross-entropy suits classification. Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 is their harmonic mean. Parameters are learned; hyperparameters are chosen.',
      m: `Which is one of the five core components of a supervised system?|An optimizer|A web server|A compiler|A user interface
In Mitchell's formulation, P stands for|Performance metric|Probability|Parameter|Prediction
Which quantity is a learned parameter?|A bias value|The batch size|The learning rate|The number of layers
Which set is used to tune hyperparameters?|Validation set|Test set|Training set only|Deployment data
Why does MSE square the errors?|Large errors are penalized much more|It makes all errors equal to one|It converts regression into classification|It removes the need for targets
The true class gets probability 0.2 instead of 0.8. Cross-entropy|Increases|Decreases|Stays the same|Becomes zero
Missing a sick patient is very costly. Which metric matters most?|Recall|Precision|R²|MSE
Which is a regression metric?|MAE|Precision|F1-score|Recall
Which step comes right after cleaning and exploring data?|Split the data|Deploy the model|Monitor the model|Tune the final test score
Gradient descent can be pictured as|Walking downhill on the loss landscape|Sorting the training examples|Counting the correct labels|Removing features one by one`,
      f: `Features are the measurable input attributes.|T|
Loss and the business metric are always the same thing.|F|The lecture separates them.
High accuracy guarantees a good rare-disease detector.|F|Predicting "healthy" for all can still score high.
80/10/10 is a common data split.|T|
Hyperparameters are updated by every training step.|F|Parameters are.
Cross-entropy is zero for a perfect prediction.|T|`,
      e: `Why should the test set not be used to tune the model?|Decisions based on it leak information, so the final score is no longer an honest estimate of generalization.
Discuss the trade-off between precision and recall with one example.|A lower decision threshold catches more positives (recall up) but raises false alarms (precision down), e.g. disease screening.`,
      p: `TP=40, FP=10, FN=20, TN=930. Find accuracy, precision, recall and F1.|Accuracy 0.97, precision 0.80, recall 0.667, F1 ≈ 0.727.
True values [10, 20, 30], predictions [12, 18, 33]. Find the MSE.|(4 + 4 + 9) / 3 ≈ 5.67.`
    },
    {
      t: 'Week 3: Mathematics',
      s: 'A neuron is a dot product; a layer is a matrix multiplication (m×n times n×p gives m×p). The gradient is the vector of partial derivatives and points to steepest increase. The chain rule powers backpropagation.',
      m: `Two non-zero vectors have dot product 0. They are|Perpendicular|Parallel|Identical|Opposite
The length of the vector (6, 8) is|10|14|48|100
A (4×5) matrix times a (5×2) matrix gives|4×2|5×5|2×4|4×5
Matrix multiplication is in general|Not commutative|Always commutative|Only defined for square matrices|Done element by element
Geometrically, a derivative is the|Slope of the tangent line|Area under the curve|Length of the curve|Intercept on the y-axis
For f(x,y)=x²+y², the gradient at (1,2) is|(2, 4)|(1, 4)|(2, 2)|(4, 2)
To decrease a loss fastest, move along|The negative gradient|The positive gradient|A perpendicular direction|The weight vector
The derivative of sin(x²) is|2x·cos(x²)|cos(x²)|2x·sin(x)|cos(2x)
In a computational graph, the backward pass computes|Gradients|The input data|The data split|New labels
Which PyTorch feature automates differentiation?|Autograd|DataLoader|Colab|NumPy`,
      f: `A training example can be represented as a vector of features.|T|
The partial derivative changes all variables at once.|F|Others are held fixed.
The forward pass goes from inputs to output.|T|
The gradient points toward steepest decrease.|F|It points to steepest increase.
The weighted sum of a neuron is a dot product.|T|
For y=f(u), u=g(x): dy/dx = dy/du + du/dx.|F|The two are multiplied.`,
      e: `Why is matrix multiplication important for a neural network layer?|The weight matrix lets a whole layer compute all weighted sums at once, which GPUs parallelize.
Explain forward and backward passes in a computational graph.|Forward computes node values left to right; backward multiplies local gradients right to left by the chain rule.`,
      p: `a=(1,3,−2), b=(4,0,5). Find a·b.|4 + 0 − 10 = −6.
A=[[1,2],[3,4]], B=[[0,1],[5,2]]. Find AB.|[[10,5],[20,11]].
f=x²y+3y. Find both partial derivatives at (3,2).|∂f/∂x = 2xy = 12, ∂f/∂y = x²+3 = 12.
f=(x+y)z with x=3, y=1, z=−2. Find f and its gradients.|f=−8; ∂f/∂x=−2, ∂f/∂y=−2, ∂f/∂z=4.`
    },
    {
      t: 'Week 4: Neural networks',
      s: 'An artificial neuron has weighted synapses, an adder and an activation function. v = Σwx + b. Feedforward networks have no loops; recurrent networks have at least one. The brain is nonlinear and massively parallel.',
      m: `Which biological part carries the output of a neuron?|Axon|Dendrite|Cell body|Receptor
In the nervous system model, effectors|Turn brain impulses into responses|Convert stimuli into impulses|Store synaptic weights|Sum the dendrite signals
Where is a network's acquired knowledge stored?|In the synaptic weights|In the input layer|In the activation names|In the test set
Generalization means|Good outputs for unseen inputs|Memorizing every training sample|Using more hidden layers|Removing the bias
The bias applies which transformation to the linear combiner output?|Affine|Logarithmic|Trigonometric|Quadratic
A bias can be treated as a weight on an input fixed at|+1|0|The target value|The learning rate
In the notation wₖⱼ, the weight goes|From unit j to unit k|From unit k to unit j|From layer k to itself|From the output to the input
A network is called deep when it has|More than one hidden layer|More than one input|A bias term|A step function
Which task has no class labels given?|Clustering|Classification|Supervised regression|Object recognition with labels
Which is a recurrent network?|Hopfield network|Single-layer perceptron|ADALINE|Multilayer perceptron`,
      f: `An inhibitory signal makes a neuron more likely to fire.|F|Less likely.
The brain is faster than a computer at arithmetic.|F|It is faster at vision and pattern recognition.
The input layer performs no computation.|T|
Neural networks can be used for optimization and prediction.|T|
Recurrent networks suit sequential data.|T|
The adder is a non-linear operation.|F|It is a linear combiner.`,
      e: `Compare how the biological neuron maps to the artificial neuron.|Dendrites→inputs, synapses→weights, cell body→adder and activation, axon→output.
State three properties of neural networks and explain one.|Nonlinearity, input-output mapping, adaptivity; e.g. adaptivity: weights can be retrained when the environment changes.`,
      p: `w=(0.5,−1,2), x=(4,1,0.5), b=−1. Find v.|2 − 1 + 1 − 1 = 1.
How many weights and biases are in a fully connected 10-4-2 network?|Weights 40+8=48, biases 4+2=6.`
    },
    {
      t: 'Week 5: Activations and learning',
      s: 'Activations: identity, step, signum, sigmoid, tanh, ReLU, piecewise-linear, softmax. A stochastic neuron fires with probability P(v). Learning is supervised or unsupervised; rules include Hebbian, error-correction, competitive and stochastic.',
      m: `The slope of the logistic sigmoid (parameter a) at the origin is|a/4|a|4a|1/a
As a approaches infinity, the sigmoid approaches the|Threshold function|Identity function|Softmax function|Ramp function
ReLU returns for a negative input|0|−1|The input|1
Which activation is bipolar?|tanh|Logistic sigmoid|Step|Softmax
Softmax is most used in|The output layer of a multiclass classifier|The input layer of a regressor|The weight initialization|The data split
In a stochastic neuron, as T approaches 0 the model becomes|Deterministic|Fully random|Linear|Recurrent
Competitive learning is mainly used for|Clustering|Regression with targets|Computing gradients|Normalizing inputs
Hebbian learning is related in the lecture to|PCA and dimensionality reduction|Backpropagation|Dropout|Early stopping
Connections in a Hopfield network are|Symmetric|One-directional|Absent|Only self-feedback
A 10-4-2 network has how many output neurons?|2|10|4|16`,
      f: `The identity function gives y = net.|T|
The step function is continuous.|F|It jumps at zero.
In a Hopfield network there are no self-feedback loops.|T|
Unsupervised learning uses an error signal from a teacher.|F|No teacher response exists.
Predicting tomorrow's temperature is regression.|T|
A feedforward network may contain loops.|F|`,
      e: `Compare deterministic and stochastic neuron models.|Deterministic: same input gives same output. Stochastic: firing (+1 or −1) is probabilistic, e.g. with sigmoid P(v).
Compare supervised and unsupervised learning (data, error signal, tasks).|Supervised: labeled data, error from target, classification/regression. Unsupervised: unlabeled, no error signal, clustering/dimensionality reduction.`,
      p: `W=[2,−1], x=[1,4], b=0.5. Find the output for signum, linear and ReLU.|v=−1.5: signum −1, linear −1.5, ReLU 0.
Find softmax for z=[0, ln 3].|[0.25, 0.75].
Piecewise-linear (y=v+0.5 for −0.5<v<0.5, saturating at 0 and 1): find y for v=0.2 and v=2.|0.7 and 1.`
    },
    {
      t: 'Week 6: Perceptron to MLP',
      s: 'Perceptron rule: w ← w+η(t−y)x. ADALINE minimizes MSE with the LMS rule. MLPs use backpropagation: δ=(d−y)f′ at outputs, δ=f′Σδw in hidden layers. Improve with momentum and normalization; regularize with early stopping, weight decay, dropout, augmentation.',
      m: `The perceptron converges in finite steps if the data are|Linearly separable|Noisy|Unlabeled|Very large
ADALINE computes its weight update using|A linear output|A step output|A softmax output|A random output
Which is also called the delta rule?|LMS (Widrow–Hoff)|Hebb's rule|Competitive rule|Boltzmann rule
Mini-batch gradient descent computes the gradient from|A small part of the training set|Exactly one example|The whole test set|Only misclassified weights
The derivative of the logistic sigmoid with a=1 is|y(1−y)|1−y²|y²|1/y
Momentum adds to the weight change a fraction of|The previous weight change|The test error|The input mean|The dropout rate
Batch normalization is applied|Between layers of the network|Only to the labels|Only at deployment|To the learning rate
Early stopping monitors the error on the|Validation set|Training set only|Test set|Input weights
At test time, standard dropout|Uses all neurons with scaled outputs|Drops half of the neurons again|Removes all hidden layers|Retrains the weights
Which augmentation is unsuitable for handwritten digits?|Horizontal flip|Slight translation|Small rotation|Added noise
L2 weight decay pushes weights toward|Zero|One|Infinity|The targets
A sigmoid or softmax output with cross-entropy gives ∂L/∂z equal to|y − t|t·y|y(1−y)|log t`,
      f: `Data augmentation should also warp the test examples.|F|Only training data.
Backpropagation guarantees the global minimum.|F|It may stop in a local minimum.
An MLP with only linear activations equals a single-layer network.|T|
The ADALINE error surface has a single global minimum.|T|
Overfitting shows a large gap between training and test error.|T|
Batch normalization works best with very small batches.|F|It is unreliable there.`,
      e: `Compare the perceptron and ADALINE learning rules.|Perceptron uses the thresholded output and stops at zero errors; ADALINE uses the linear output, minimizes MSE and finds a best fit even if not separable.
Describe three ways to deal with local minima.|Different architectures, several random initial weights, ensembles, momentum.`,
      p: `Signum perceptron: w=(0.5,−0.5), b=0, x=(1,2), t=+1, η=0.5. Do one update.|v=−0.5, y=−1, e=2. New w=(1.5,1.5), b=1.
Sigmoid output (a=1): y=0.8, d=1. Find δ.|0.2×0.8×0.2 = 0.032.
ADALINE: w=0.2, x=2, d=1, η=0.1, no bias. Find the new w.|y=0.4, e=0.6, w=0.32.
−η∂E/∂w=0.1, previous change=0.2, momentum=0.9. Find the new change.|0.1 + 0.9×0.2 = 0.28.`
    }
  ];

  const EX = [
    [
      `Which is a generative application of deep learning?|Creating new images and text|Sorting a list|Storing records in a database|Compressing a folder
Which role focuses on deployment and ML infrastructure?|MLOps engineer|AI product role|Research scientist|Data entry clerk
Which milestone came first?|McCulloch–Pitts neuron|AlexNet|Backpropagation popularized|Deep belief networks
Which field does protein structure prediction belong to?|Science applications|Speech synthesis|Recommendation|Game playing
The course philosophy is to|Build intuition before formalism|Memorize equations first|Avoid implementation|Study hardware only`,
      `Speech recognition is a deep learning application.|T|
Classical ML models are often easier to interpret.|T|
The first AI winter started after AlexNet.|F|It followed the 1969 critique.`,
      `Describe the two AI winters and what ended the second one.|First: late 1960s to 1970s after the perceptron critique. Second: early 1990s to early 2000s. Deep belief networks (2006) and AlexNet (2012) drove the resurgence.`,
      `Order these: LeNet, Perceptron, AlexNet, deep belief networks.|Perceptron (1958), LeNet (1989–98), deep belief networks (2006), AlexNet (2012).`
    ],
    [
      `F1-score is the harmonic mean of|Precision and recall|Accuracy and loss|MSE and MAE|TP and TN
A false positive is|A negative case predicted positive|A positive case predicted negative|A positive case predicted positive|A negative case predicted negative
The last stage of the project lifecycle is|Deploy and monitor|Split the data|Collect data|Define the problem
In a housing dataset, the number of bedrooms is a|Feature|Label|Loss|Hyperparameter
An objective function|Defines good performance numerically|Stores the dataset|Splits the data|Draws the network`,
      `The optimizer adjusts parameters to reduce the loss.|T|
R² is a classification metric.|F|It is a regression metric.
Batch size is a hyperparameter.|T|`,
      `Explain the difference between parameters and hyperparameters with examples.|Parameters (weights, biases) are learned from data; hyperparameters (learning rate, batch size, layers) are chosen before training.`,
      `TP=30, FP=20, FN=10, TN=40. Find accuracy, precision, recall and F1.|0.70, 0.60, 0.75, ≈0.667.
True values [5,7], predictions [4,10]. Find the MSE.|(1+9)/2 = 5.`
    ],
    [
      `If a·b is large and positive, the vectors|Point in similar directions|Are perpendicular|Point in opposite directions|Have zero length
An m×n matrix has|m rows and n columns|n rows and m columns|m+n rows|m×n rows
The derivative of x²−2x+1 is|2x−2|2x+1|x−2|2x
The chain rule multiplies|Derivatives of the composed functions|The inputs by the labels|Two datasets|The weights by zero
In a computational graph, nodes and edges represent|Operations and value flow|Classes and labels|Epochs and batches|Errors only`,
      `A·B always equals B·A.|F|Not commutative in general.
The gradient is a vector.|T|
The derivative measures a rate of change.|T|`,
      `Why is the chain rule essential for deep networks?|A network is a long composite function; the chain rule gives the derivative of the loss for every weight.`,
      `y=(3x+1)². Find dy/dx at x=2.|6(3x+1) = 42.
f=x²+y², point (−1,2), η=0.1. Take one gradient descent step.|Gradient (−2,4); new point (−0.8,1.6).`
    ],
    [
      `Which cell part processes the signals?|Cell body|Axon|Synapse|Dendrite
The junction between an axon and a dendrite is the|Synapse|Nucleus|Effector|Receptor
A network without any loop is|Feedforward|Recurrent|Hopfield|Boltzmann
MLP and RBF are examples of|Multilayer feedforward networks|Single-layer networks|Recurrent networks|Clustering rules
A biological neuron fires when the summed signal|Exceeds a threshold|Equals zero always|Is purely inhibitory|Leaves the axon`,
      `Receptors convert stimuli into electrical impulses.|T|
A neural network is a massively parallel distributed processor.|T|
The human brain has about 10,000 neurons.|F|About 100 billion; each connects to about 10,000.`,
      `Explain the effect of adding a bias to a neuron.|It applies an affine transformation, shifting the decision boundary away from the origin; it acts like a threshold.`,
      `How many weights and biases are in a fully connected 3-5-2 network?|Weights 15+10=25, biases 7.
Threshold neuron w=(1,1), b=−1.5, x=(1,0). Find the output.|v=−0.5, output 0.`
    ],
    [
      `The logistic sigmoid output range is|(0, 1)|(−1, 1)|(0, ∞)|(−∞, ∞)
The McCulloch–Pitts model uses which activation?|Threshold|Softmax|ReLU|tanh
Activation functions mainly give a network|Non-linearity|More data|Fewer layers|Labels
SOFM is a model for|Unsupervised learning|Supervised regression|Backpropagation only|Early stopping
Which is a supervised learning rule?|Least mean square|Competitive learning|Self-organizing maps|PCA`,
      `Softmax outputs sum to 1.|T|
Signum outputs are 0 and 1.|F|They are −1 and +1.
Elman and Jordan networks are recurrent.|T|`,
      `Why do we need activation functions?|They add non-linearity and limit the output range; continuous ones make the neuron trainable.`,
      `Sigmoid with a=2 and v=0. Find the output and the slope.|y=0.5, slope a·y(1−y)=0.5.`
    ],
    [
      `Too large a learning rate tends to cause|Oscillation|A guaranteed minimum|Zero gradients always|More data
Dropout is mainly used to reduce|Overfitting|Dataset size|Input dimension|The number of classes
Standardization gives data with|Zero mean and unit variance|Range 0 to 10|Only positive values|Zero variance
Batch gradient descent updates after|Seeing the whole training set|Each example|Every test case|Each neuron
Underfitting means|High error even on training data|Low training and high test error|Perfect generalization|Too much dropout`,
      `Dropped neurons take no part in backpropagation for that pass.|T|
The perceptron rule changes weights on correct outputs.|F|The error is zero.
Momentum can speed up convergence.|T|`,
      `Compare batch, stochastic and mini-batch gradient descent.|Batch uses all data per step (stable, costly); SGD uses one example (fast, noisy); mini-batch balances both and parallelizes well.`,
      `Signum perceptron: w=(1,−1), b=0, x=(2,1), t=−1, η=0.25. Update once.|y=+1, e=−2, w=(0,−1.5), b=−0.5.
w=4, η=0.2, λ=0.1, ∂E/∂w=0.5. Apply weight decay once.|4 − 0.2(0.5+0.4) = 3.82.
Sigmoid hidden unit z=0.8, next deltas (0.1,−0.2), weights (2,0.5). Find δ.|0.8×0.2×0.1 = 0.016.`
    ]
  ];

  EX.forEach((a, i) => ['m', 'f', 'e', 'p'].forEach((k, j) => { D[i][k] += '\n' + a[j]; }));

  const MK = `0m|A chess program uses only hand-written rules. It is|AI but not machine learning|Deep learning|Machine learning but not AI|Neither AI nor software
0m|Which change after 2000 most helped train large networks?|Much bigger datasets and faster parallel hardware|The first definition of a neuron|Removing activation functions|Using smaller datasets
0m|Which is NOT one of the three converging factors of deep learning success?|Larger computer monitors|Data|Compute|Algorithms
0m|Minsky and Papert's 1969 critique targeted|The limits of the single-layer perceptron|The cost of GPUs|The size of ImageNet|Transformer attention
0m|A company has millions of labeled voice recordings. Why use deep learning?|It can learn features from raw signals itself|It needs no examples|Audio is tabular data|Rules always work better
1m|A model predicts exam grades from study hours and attendance. The label is|The exam grade|Study hours|Attendance|The model weights
1m|Which data should play no part in any training or tuning decision?|Test set|Training set|Validation set|Mini-batches
1m|Which is a hyperparameter?|Learning rate|A connection weight|A neuron bias|A weight learned by backpropagation
1m|To classify images into 10 classes, the usual loss is|Cross-entropy|Mean squared error of pixel values|R²|F1-score
1m|A fraud system must rarely accuse an honest customer. Keep which metric high?|Precision|Recall|Training loss|MSE
2m|A is 3×4. For A·B to exist, B must have|4 rows|3 rows|4 columns|The same shape as A
2m|The product of a (5×3) and a (3×2) matrix has size|5×2|3×3|2×5|5×3
2m|The derivative of f(x)=x⁴ at x=2 is|32|16|8|24
2m|For f(x,y,z), the gradient has|Three partial derivatives|One number|The three input values|Nine weights
2m|The chain rule is needed because the loss is|A composition of many functions|Always linear|Independent of the weights|Computed without outputs
3m|Which part carries signals into the biological neuron?|Dendrite|Axon|Effector|Nucleus
3m|In the neuron model, the component that combines weighted signals is the|Summing junction|Activation function|Synaptic weight|Output link
3m|w=[1,3,−2], x=[2,1,4], b=1.5. The value of v is|−1.5|−3|1.5|13
3m|With b=0, a two-input linear decision boundary|Passes through the origin|Disappears|Is always vertical|Becomes a circle
3m|A task has 6 features and 3 classes. A suitable layout is|6-8-3|3-8-6|8-6-3|6-3-8
4m|signum(2.4) equals|+1|2.4|0|−1
4m|Why is a step function unsuitable for gradient training?|Its derivative is zero almost everywhere|Its output is too large|It is too smooth|It has negative outputs only
4m|Which function has outputs strictly between −1 and 1?|tanh|Logistic sigmoid|ReLU|Softmax
4m|Which vector could be a softmax output?|[0.2, 0.3, 0.5]|[1, 1, 1]|[−0.2, 0.7, 0.5]|[0.5, 0.9, 0.3]
4m|Grouping customers without any target labels is|Unsupervised learning|Supervised classification|Regression|Error-correction learning
5m|Which problem can a single-layer perceptron solve?|AND|XOR|XNOR|Two concentric circles
5m|w=(1,1), x=(0,1), t=0, y=1, η=1. After one update, w is|(1, 0)|(1, 2)|(0, 1)|(1, 1)
5m|Updating the weights after every single example is called|Stochastic gradient descent|Batch gradient descent|Early stopping|Weight decay
5m|If t=y for one pattern, the perceptron update is|Zero|Equal to the input|Equal to the bias|Doubled
5m|In backpropagation, hidden deltas are computed|After the output deltas|Before the forward pass|Before the output deltas|From the test set
3p|Exam practice 1a: inputs (2,4,−1,0), weights (0.5,0.25,1,0.8). Find the net input.|1 + 1 − 1 + 0 = 1.
4p|Exam practice 1b: net input 3, step threshold 4. Find y.|3 < 4, so y = 0.
4p|Exam practice 1c: sigmoid a=1, v=3, e^(−3)=0.05. Find y.|1/1.05 ≈ 0.952.
4p|Exam practice 1d: apply ReLU to v=−2.5 and v=3.|0 and 3.
2p|Exam practice 1e: f=(x+y)·z, x=3, y=−7, z=2. Find f.|(−4)(2) = −8.
3e|Exam practice 2a: name the basic parts of a neuron model and the role of each.|Synaptic weights scale inputs; the adder sums them; the activation function limits and transforms the output.
3p|Exam practice 2b: on paper, draw a fully connected 3-4-2 network. Count weights and biases.|Every unit connects to every unit in the next layer. Weights 12+8=20, biases 4+2=6.
3e|Exam practice 2c: copy and complete a table for feedforward and recurrent networks: signal direction, feedback loops, one example.|Feedforward: one direction, no loops, MLP. Recurrent: includes feedback, at least one loop, Hopfield.
5e|Exam practice 3-1: can one perceptron compute XNOR? Explain and propose a fix.|No, XNOR is not linearly separable. Add a hidden layer with non-linear activation.
1e|Exam practice 3-2: training accuracy 99%, validation 65%. Diagnose and give two remedies.|Overfitting. Use more data or augmentation, dropout, weight decay or early stopping.
4e|Exam practice 3-3: what can a five-layer network with only linear activations represent?|Only a linear (affine) mapping, the same as one layer, so hidden layers need non-linearity.
5e|Exam practice 3-4: one loss curve oscillates and grows, another falls very slowly. Explain each.|First: learning rate too large. Second: learning rate too small.`
    .split('\n')
    .map((l) => {
      const parts = l.split('|');
      const h = parts[0];
      const r = parts.slice(1);
      const w = Number(h[0]);
      const k = h[1];
      D[w][k] += '\n' + r.join('|');
      return { k, w, r };
    });

  const TYPES = {
    m: 'Multiple choice',
    f: 'True or false',
    e: 'Essay',
    p: 'Problems'
  };

  const TYPE_META = {
    m: { labelAr: 'اختيار من متعدد', badgeEn: 'MCQ', isObjective: true },
    f: { labelAr: 'صح وغلط', badgeEn: 'True / False', isObjective: true },
    e: { labelAr: 'مقالي', badgeEn: 'Essay', isObjective: false },
    p: { labelAr: 'مسائل', badgeEn: 'Problems', isObjective: false }
  };

  const STORE_KEY = 'dl_drbelal_qbank_state_v2';

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        return {
          answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
          viewMode: parsed.viewMode === 'all' ? 'all' : 'single'
        };
      }
    } catch (_) {}
    return { answers: {}, viewMode: 'single' };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rows(wObj, k) {
    return wObj[k].split('\n').filter(Boolean).map((l) => l.split('|'));
  }

  function getAllQuestions() {
    return D.flatMap((wObj, i) =>
      Object.keys(TYPES).flatMap((k) => rows(wObj, k).map((r) => ({ k, w: i, r })))
    );
  }

  // Deterministic per-question shuffle so MCQ options aren't always A and stay stable across reloads
  function seededShuffle(arr, seedStr) {
    const out = arr.slice();
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    for (let i = out.length - 1; i > 0; i--) {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      const j = (h >>> 0) % (i + 1);
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildNormalizedItems(rawList, prefix) {
    return rawList.map((z, idx) => {
      const id = `${prefix}_${z.k}_${idx}`;
      const prompt = z.r[0] || '';
      if (z.k === 'm') {
        const correctAnswer = z.r[1] || '';
        const options = seededShuffle(z.r.slice(1), `${id}:${prompt}`);
        return {
          id,
          idx,
          k: 'm',
          w: z.w,
          weekTitle: D[z.w].t,
          prompt,
          options,
          correctAnswer,
          rationale: ''
        };
      }
      if (z.k === 'f') {
        const correctAnswer = z.r[1] === 'T' ? 'True' : 'False';
        return {
          id,
          idx,
          k: 'f',
          w: z.w,
          weekTitle: D[z.w].t,
          prompt,
          options: ['True', 'False'],
          correctAnswer,
          rationale: z.r[2] || ''
        };
      }
      return {
        id,
        idx,
        k: z.k,
        w: z.w,
        weekTitle: D[z.w].t,
        prompt,
        options: [],
        correctAnswer: z.r[1] || '',
        rationale: ''
      };
    });
  }

  const PRACTICE_ITEMS = buildNormalizedItems(getAllQuestions(), 'pr');
  const MOCK_ITEMS = buildNormalizedItems(MK, 'mk');

  let activeKeyHandler = null;

  function teardownActiveRuntime() {
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function copyTextSafe(text, btn) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;
    navigator.clipboard.writeText(text).then(() => {
      if (!btn) return;
      const prev = btn.textContent;
      btn.textContent = '✓ تم النسخ';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('is-copied');
      }, 1500);
    }).catch(() => {});
  }

  function formatCopyQuestion(item, displayNum) {
    const letters = ['A', 'B', 'C', 'D'];
    const lines = [`${displayNum}. [${item.weekTitle}] ${item.prompt}`];
    if (item.k === 'm') {
      item.options.forEach((opt, i) => lines.push(`${letters[i] || i + 1}) ${opt}`));
    } else if (item.k === 'f') {
      lines.push('T) True', 'F) False');
    } else {
      lines.push(`Answer: ${item.correctAnswer}`);
    }
    return lines.join('\n');
  }

  function mountDlStudioScreen(containerEl, mode) {
    if (!containerEl) return;
    teardownActiveRuntime();

    const isMock = mode === 'mock';
    const items = isMock ? MOCK_ITEMS : PRACTICE_ITEMS;
    const availableTypes = ['m', 'f', 'e', 'p'].filter((k) => items.some((it) => it.k === k));

    const store = loadStore();
    const ui = {
      activeType: availableTypes[0] || 'm',
      weekFilter: 'all', // 'all' | 0..5
      statusFilter: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
      viewMode: store.viewMode, // 'single' | 'all'
      currentIdx: 0,
      revealedWritten: {}, // { [id]: true }
      revealAllWritten: false,
      searchQuery: ''
    };

    function getTypeItems(typeKey) {
      return items.filter((it) => it.k === typeKey);
    }

    function getWeekScopedItems() {
      return items.filter((it) => it.k === ui.activeType && (ui.weekFilter === 'all' || it.w === ui.weekFilter));
    }

    function getVisibleItems() {
      const base = getWeekScopedItems();
      const meta = TYPE_META[ui.activeType];
      if (meta && meta.isObjective) {
        if (ui.viewMode === 'single') return base;
        return base.filter((it) => {
          const chosen = store.answers[it.id];
          if (ui.statusFilter === 'unanswered') return !chosen;
          if (ui.statusFilter === 'correct') return chosen && chosen === it.correctAnswer;
          if (ui.statusFilter === 'wrong') return chosen && chosen !== it.correctAnswer;
          return true;
        });
      }
      const q = ui.searchQuery.trim().toLowerCase();
      if (!q) return base;
      return base.filter((it) => (it.prompt + ' ' + it.correctAnswer + ' ' + it.weekTitle).toLowerCase().includes(q));
    }

    function computeStats(list) {
      let answered = 0;
      let correct = 0;
      let wrong = 0;
      for (const it of list) {
        const chosen = store.answers[it.id];
        if (chosen) {
          answered++;
          if (chosen === it.correctAnswer) correct++;
          else wrong++;
        }
      }
      return { total: list.length, answered, correct, wrong };
    }

    function patchObjectiveAnswerInPlace(item) {
      const weekScoped = getWeekScopedItems();
      const idx = weekScoped.indexOf(item);
      if (idx < 0) {
        render();
        return;
      }
      const stats = computeStats(weekScoped);
      const pct = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;

      // 1. Update progress strip & bar in place
      const numsEl = containerEl.querySelector('.dlb-progress-nums');
      if (numsEl) {
        numsEl.innerHTML = `
          <span>تم حل <strong>${stats.answered}</strong> من <strong>${stats.total}</strong></span>
          <span class="dlb-stat-ok">صح: <strong>${stats.correct}</strong></span>
          <span class="dlb-stat-no">غلط: <strong>${stats.wrong}</strong></span>
        `;
      }
      const actionsEl = containerEl.querySelector('.dlb-progress-actions');
      if (actionsEl) {
        actionsEl.innerHTML = `
          ${stats.wrong > 0 ? '<button id="dlbRetryWrongBtn" class="btn-sm btn-outline" type="button">↻ إعادة الغلط فقط</button>' : ''}
          ${stats.answered > 0 ? '<button id="dlbResetScopeBtn" class="btn-sm btn-outline" type="button">🗑 تصفير القسم</button>' : ''}
        `;
      }
      const barFill = containerEl.querySelector('.dl-studio-progress-fill');
      if (barFill) barFill.style.width = `${pct}%`;

      // 2. Update status filter counts in place (when in 'all' view)
      if (ui.viewMode === 'all') {
        const setChip = (st, txt) => {
          const b = containerEl.querySelector(`[data-dlb-status="${st}"]`);
          if (b) b.textContent = txt;
        };
        setChip('all', `الكل (${stats.total})`);
        setChip('unanswered', `لم يُحل (${stats.total - stats.answered})`);
        setChip('wrong', `الغلط (${stats.wrong})`);
        setChip('correct', `الصح (${stats.correct})`);
      }

      // 3. Update question-map dot in place
      const dot = containerEl.querySelector(`.q-dot[data-dlb-jump="${idx}"]`);
      if (dot) {
        const chosen = store.answers[item.id];
        dot.classList.remove('correct', 'wrong');
        if (chosen) dot.classList.add(chosen === item.correctAnswer ? 'correct' : 'wrong');
      }

      // 4. Patch ONLY this single card in place (zero 122-card DOM rebuild, zero scroll jump!)
      const cardEl = containerEl.querySelector(`[data-dlb-card-id="${item.id}"]`);
      if (cardEl) {
        if (ui.viewMode === 'all' && ui.statusFilter === 'unanswered') {
          cardEl.remove();
          const listWrap = containerEl.querySelector('.mcq-container');
          if (listWrap && !listWrap.querySelector('.mcq-card')) {
            listWrap.innerHTML = '<div class="empty-state">لا توجد أسئلة مطابقة للتصفية الحالية.</div>';
          }
        } else {
          cardEl.outerHTML = renderObjectiveCard(item, idx + 1, weekScoped.length);
        }
      } else {
        render();
      }
    }

    function selectAnswer(item, chosenText) {
      if (store.answers[item.id]) return;
      store.answers[item.id] = chosenText;
      saveStore(store);
      const isOk = chosenText === item.correctAnswer;
      if (typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('mcq_answer', {
          subject: 'dl',
          lectureNum: String(item.w + 1),
          lectureLabel: `${isMock ? 'Mock Exam' : 'Practice'} · ${item.weekTitle}`,
          section: isMock ? 'mock' : 'practice',
          itemKey: item.id,
          itemLabel: item.prompt.slice(0, 90),
          isCorrect: isOk
        });
      }
      patchObjectiveAnswerInPlace(item);
    }

    function renderObjectiveCard(item, displayNum, totalCount) {
      const chosen = store.answers[item.id];
      const isAnswered = Boolean(chosen);
      const isOk = isAnswered && chosen === item.correctAnswer;
      const letters = ['A', 'B', 'C', 'D'];

      const optsHtml = item.options
        .map((optText, idx) => {
          const keyLbl = item.k === 'f' ? (optText === 'True' ? 'T' : 'F') : letters[idx] || String(idx + 1);
          let cls = 'option-btn';
          if (isAnswered) {
            if (optText === item.correctAnswer) cls += ' is-correct';
            else if (optText === chosen) cls += ' is-wrong';
          }
          return `
            <button class="${cls}" type="button" data-dlb-ans-id="${esc(item.id)}" data-dlb-opt-idx="${idx}" ${isAnswered ? 'disabled' : ''}>
              <span class="option-letter" dir="ltr">${esc(keyLbl)}</span>
              <span class="option-text" dir="ltr">${esc(optText)}</span>
            </button>
          `;
        })
        .join('');

      const feedbackHtml = isAnswered
        ? `
          <div class="dlb-feedback-strip ${isOk ? 'is-ok' : 'is-no'}">
            <div class="dlb-feedback-head">
              <strong>${isOk ? '✓ إجابة صحيحة' : '✕ إجابة خاطئة'}</strong>
              <span dir="ltr">Correct answer: <strong>${esc(item.correctAnswer)}</strong></span>
            </div>
            ${item.rationale ? `<p class="dlb-rationale-text" dir="ltr">${esc(item.rationale)}</p>` : ''}
          </div>
        `
        : '';

      return `
        <article class="mcq-card ${isAnswered ? (isOk ? 'card-correct' : 'card-wrong') : ''}" data-dlb-card-id="${esc(item.id)}">
          <div class="mcq-card-head">
            <div class="dlb-card-badges">
              <span class="q-badge">سؤال ${displayNum} من ${totalCount}</span>
              <span class="dlb-week-pill" dir="ltr">${esc(item.weekTitle)}</span>
            </div>
            <button class="btn-sm btn-outline copy-action-btn" type="button" data-dlb-copy-id="${esc(item.id)}" data-dlb-copy-num="${displayNum}">📋 نسخ السؤال</button>
          </div>
          <p class="mcq-question" dir="ltr">${esc(item.prompt)}</p>
          <div class="options-list" dir="ltr">${optsHtml}</div>
          ${feedbackHtml}
        </article>
      `;
    }

    function renderWrittenCard(item, displayNum, totalCount) {
      const isOpen = ui.revealAllWritten || Boolean(ui.revealedWritten[item.id]);
      const typeAr = TYPE_META[item.k].labelAr;
      return `
        <article class="mcq-card dlb-written-card" data-dlb-card-id="${esc(item.id)}">
          <div class="mcq-card-head">
            <div class="dlb-card-badges">
              <span class="q-badge">${esc(typeAr)} ${displayNum} من ${totalCount}</span>
              <span class="dlb-week-pill" dir="ltr">${esc(item.weekTitle)}</span>
            </div>
            <button class="btn-sm btn-outline copy-action-btn" type="button" data-dlb-copy-id="${esc(item.id)}" data-dlb-copy-num="${displayNum}">📋 نسخ</button>
          </div>
          <p class="mcq-question" dir="ltr">${esc(item.prompt)}</p>
          <div class="dlb-written-actions">
            <button class="btn-sm ${isOpen ? 'btn-secondary' : 'btn-primary'}" type="button" data-dlb-toggle-written="${esc(item.id)}">
              ${isOpen ? '▴ إخفاء الإجابة النموذجية' : '👁 عرض إجابة الدكتور النموذجية'}
            </button>
          </div>
          ${
            isOpen
              ? `
                <div class="dlb-notebook-answer" dir="ltr">
                  <div class="dlb-notebook-answer-label">Model Answer · by Dr Belal</div>
                  <p class="dlb-notebook-answer-text">${esc(item.correctAnswer)}</p>
                </div>
              `
              : ''
          }
        </article>
      `;
    }

    function render() {
      const typeMeta = TYPE_META[ui.activeType] || TYPE_META.m;
      const isObj = typeMeta.isObjective;
      const weekScoped = getWeekScopedItems();
      const visible = getVisibleItems();
      const stats = isObj ? computeStats(weekScoped) : { total: weekScoped.length, answered: 0, correct: 0, wrong: 0 };
      const pct = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;

      if (ui.currentIdx >= weekScoped.length) ui.currentIdx = Math.max(0, weekScoped.length - 1);
      if (ui.currentIdx < 0) ui.currentIdx = 0;

      // Build Type Tabs (اختيار من متعدد / صح وغلط / مقالي / مسائل)
      const typeTabsHtml = availableTypes
        .map((k) => {
          const m = TYPE_META[k];
          const cnt = getTypeItems(k).length;
          const active = ui.activeType === k;
          return `
            <button class="dlb-type-tab ${active ? 'active' : ''}" type="button" data-dlb-type="${k}" role="tab" aria-selected="${active}">
              <span>${esc(m.labelAr)}</span>
              <span class="dlb-type-count">${cnt}</span>
            </button>
          `;
        })
        .join('');

      // Build Week Filter Chips
      const allTypeItems = getTypeItems(ui.activeType);
      const weekChips = [
        `<button class="chip-btn ${ui.weekFilter === 'all' ? 'active' : ''}" type="button" data-dlb-week="all">كل الأسابيع (${allTypeItems.length})</button>`
      ];
      D.forEach((wObj, wIdx) => {
        const c = allTypeItems.filter((it) => it.w === wIdx).length;
        if (c > 0) {
          weekChips.push(
            `<button class="chip-btn ${ui.weekFilter === wIdx ? 'active' : ''}" type="button" data-dlb-week="${wIdx}" dir="ltr">Week ${wIdx + 1} (${c})</button>`
          );
        }
      });

      let bodyHtml = '';

      if (isObj) {
        const mapHtml = weekScoped
          .map((it, idx) => {
            const chosen = store.answers[it.id];
            let cls = 'q-dot';
            if (chosen) cls += chosen === it.correctAnswer ? ' correct' : ' wrong';
            if (ui.viewMode === 'single' && idx === ui.currentIdx) cls += ' current';
            return `<button class="${cls}" type="button" data-dlb-jump="${idx}">${idx + 1}</button>`;
          })
          .join('');

        let cardsHtml = '';
        if (!weekScoped.length) {
          cardsHtml = '<div class="empty-state">لا توجد أسئلة في هذا الأسبوع.</div>';
        } else if (ui.viewMode === 'single') {
          cardsHtml = renderObjectiveCard(weekScoped[ui.currentIdx], ui.currentIdx + 1, weekScoped.length);
        } else if (!visible.length) {
          cardsHtml = '<div class="empty-state">لا توجد أسئلة مطابقة للتصفية الحالية.</div>';
        } else {
          cardsHtml = visible
            .map((it) => {
              const pos = weekScoped.indexOf(it);
              return renderObjectiveCard(it, pos + 1, weekScoped.length);
            })
            .join('');
        }

        const singleNavHtml = ui.viewMode === 'single' && weekScoped.length > 0
          ? `
            <div class="single-nav-bar">
              <button id="dlbPrevBtn" class="btn-secondary" type="button" ${ui.currentIdx <= 0 ? 'disabled' : ''}>→ السؤال السابق</button>
              <span class="single-counter">سؤال ${ui.currentIdx + 1} من ${weekScoped.length}</span>
              <button id="dlbNextBtn" class="btn-primary" type="button" ${ui.currentIdx >= weekScoped.length - 1 ? 'disabled' : ''}>السؤال التالي ←</button>
            </div>
          `
          : '';

        bodyHtml = `
          <div class="dlb-progress-strip">
            <div class="dlb-progress-nums">
              <span>تم حل <strong>${stats.answered}</strong> من <strong>${stats.total}</strong></span>
              <span class="dlb-stat-ok">صح: <strong>${stats.correct}</strong></span>
              <span class="dlb-stat-no">غلط: <strong>${stats.wrong}</strong></span>
            </div>
            <div class="dlb-progress-actions">
              ${stats.wrong > 0 ? '<button id="dlbRetryWrongBtn" class="btn-sm btn-outline" type="button">↻ إعادة الغلط فقط</button>' : ''}
              ${stats.answered > 0 ? '<button id="dlbResetScopeBtn" class="btn-sm btn-outline" type="button">🗑 تصفير القسم</button>' : ''}
            </div>
          </div>
          <div class="dl-studio-progress"><div class="dl-studio-progress-fill" style="width:${pct}%"></div></div>

          <div class="mcq-toolbar">
            <div class="view-switcher">
              <button class="chip-btn ${ui.viewMode === 'single' ? 'active' : ''}" type="button" data-dlb-view="single">سؤال بسؤال</button>
              <button class="chip-btn ${ui.viewMode === 'all' ? 'active' : ''}" type="button" data-dlb-view="all">كل الأسئلة معاً</button>
            </div>
            ${
              ui.viewMode === 'all'
                ? `
                  <div class="filter-group">
                    <button class="chip-btn ${ui.statusFilter === 'all' ? 'active' : ''}" type="button" data-dlb-status="all">الكل (${stats.total})</button>
                    <button class="chip-btn ${ui.statusFilter === 'unanswered' ? 'active' : ''}" type="button" data-dlb-status="unanswered">لم يُحل (${stats.total - stats.answered})</button>
                    <button class="chip-btn ${ui.statusFilter === 'wrong' ? 'active' : ''}" type="button" data-dlb-status="wrong">الغلط (${stats.wrong})</button>
                    <button class="chip-btn ${ui.statusFilter === 'correct' ? 'active' : ''}" type="button" data-dlb-status="correct">الصح (${stats.correct})</button>
                  </div>
                `
                : '<div class="kbd-hint desktop-only">اختصارات: <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> للإجابة · <kbd>←</kbd> <kbd>→</kbd> للتنقل</div>'
            }
          </div>

          <div class="question-map" aria-label="خريطة الأسئلة">${mapHtml}</div>
          <div class="mcq-container">${cardsHtml}</div>
          ${singleNavHtml}
        `;
      } else {
        const cardsHtml = !visible.length
          ? '<div class="empty-state">لا توجد أسئلة مطابقة للبحث.</div>'
          : visible
              .map((it) => {
                const pos = weekScoped.indexOf(it);
                return renderWrittenCard(it, pos + 1, weekScoped.length);
              })
              .join('');

        bodyHtml = `
          <div class="dlb-written-toolbar">
            <input id="dlbSearchInput" class="dl-studio-input dlb-search-inp" type="search" placeholder="ابحث داخل أسئلة ${esc(typeMeta.labelAr)}..." value="${esc(ui.searchQuery)}" dir="auto" />
            <button id="dlbToggleAllWrittenBtn" class="btn-sm btn-outline" type="button">
              ${ui.revealAllWritten ? '▴ إخفاء كل الإجابات' : '👁 إظهار كل الإجابات النموذجية'}
            </button>
          </div>
          <div class="mcq-container">${cardsHtml}</div>
        `;
      }

      containerEl.innerHTML = `
        <div class="dlb-controls-card">
          <div class="dlb-type-tabs" role="tablist" aria-label="نوع الأسئلة">
            ${typeTabsHtml}
          </div>
          <div class="dlb-week-bar" aria-label="تصفية حسب الأسبوع">
            ${weekChips.join('')}
          </div>
        </div>
        ${bodyHtml}
      `;

      let searchDebounce = null;
      const searchInp = containerEl.querySelector('#dlbSearchInput');
      if (searchInp) {
        searchInp.addEventListener('input', () => {
          ui.searchQuery = searchInp.value || '';
          if (searchDebounce) clearTimeout(searchDebounce);
          searchDebounce = setTimeout(() => {
            const listWrap = containerEl.querySelector('.mcq-container');
            if (!listWrap) return;
            const scoped = getWeekScopedItems();
            const vis = getVisibleItems();
            listWrap.innerHTML = !vis.length
              ? '<div class="empty-state">لا توجد أسئلة مطابقة للبحث.</div>'
              : vis
                  .map((it) => {
                    const p = scoped.indexOf(it);
                    return renderWrittenCard(it, p + 1, scoped.length);
                  })
                  .join('');
          }, 70);
        });
      }
    }

    containerEl.onclick = (e) => {
      const typeBtn = e.target.closest('[data-dlb-type]');
      if (typeBtn) {
        ui.activeType = typeBtn.dataset.dlbType;
        ui.weekFilter = 'all';
        ui.statusFilter = 'all';
        ui.currentIdx = 0;
        ui.searchQuery = '';
        render();
        return;
      }

      const weekBtn = e.target.closest('[data-dlb-week]');
      if (weekBtn) {
        const w = weekBtn.dataset.dlbWeek;
        ui.weekFilter = w === 'all' ? 'all' : Number(w);
        ui.currentIdx = 0;
        render();
        return;
      }

      const viewBtn = e.target.closest('[data-dlb-view]');
      if (viewBtn) {
        ui.viewMode = viewBtn.dataset.dlbView === 'all' ? 'all' : 'single';
        store.viewMode = ui.viewMode;
        saveStore(store);
        render();
        return;
      }

      const statusBtn = e.target.closest('[data-dlb-status]');
      if (statusBtn) {
        ui.statusFilter = statusBtn.dataset.dlbStatus;
        render();
        return;
      }

      const jumpBtn = e.target.closest('[data-dlb-jump]');
      if (jumpBtn) {
        const idx = Number(jumpBtn.dataset.dlbJump);
        ui.currentIdx = idx;
        if (ui.viewMode === 'all') {
          ui.viewMode = 'single';
          store.viewMode = 'single';
          saveStore(store);
        }
        render();
        return;
      }

      const ansBtn = e.target.closest('[data-dlb-ans-id]');
      if (ansBtn) {
        const id = ansBtn.dataset.dlbAnsId;
        const optIdx = Number(ansBtn.dataset.dlbOptIdx);
        const item = items.find((it) => it.id === id);
        if (item && item.options[optIdx] !== undefined) {
          selectAnswer(item, item.options[optIdx]);
        }
        return;
      }

      const copyBtn = e.target.closest('[data-dlb-copy-id]');
      if (copyBtn) {
        const item = items.find((it) => it.id === copyBtn.dataset.dlbCopyId);
        if (item) copyTextSafe(formatCopyQuestion(item, Number(copyBtn.dataset.dlbCopyNum || 1)), copyBtn);
        return;
      }

      const toggleWrittenBtn = e.target.closest('[data-dlb-toggle-written]');
      if (toggleWrittenBtn) {
        const id = toggleWrittenBtn.dataset.dlbToggleWritten;
        const scoped = getWeekScopedItems();
        if (ui.revealAllWritten) {
          ui.revealAllWritten = false;
          scoped.forEach((it) => { ui.revealedWritten[it.id] = it.id !== id; });
          const allBtn = containerEl.querySelector('#dlbToggleAllWrittenBtn');
          if (allBtn) allBtn.textContent = '👁 إظهار كل الإجابات النموذجية';
        } else {
          ui.revealedWritten[id] = !ui.revealedWritten[id];
        }
        const idx = scoped.findIndex((it) => it.id === id);
        const cardEl = containerEl.querySelector(`[data-dlb-card-id="${id}"]`);
        if (idx >= 0 && cardEl) {
          cardEl.outerHTML = renderWrittenCard(scoped[idx], idx + 1, scoped.length);
        } else {
          render();
        }
        return;
      }

      if (e.target.closest('#dlbToggleAllWrittenBtn')) {
        ui.revealAllWritten = !ui.revealAllWritten;
        if (!ui.revealAllWritten) ui.revealedWritten = {};
        render();
        return;
      }

      if (e.target.closest('#dlbPrevBtn')) {
        if (ui.currentIdx > 0) {
          ui.currentIdx--;
          render();
        }
        return;
      }

      if (e.target.closest('#dlbNextBtn')) {
        const scoped = getWeekScopedItems();
        if (ui.currentIdx < scoped.length - 1) {
          ui.currentIdx++;
          render();
        }
        return;
      }

      if (e.target.closest('#dlbRetryWrongBtn')) {
        const scoped = getWeekScopedItems();
        let firstWrong = -1;
        scoped.forEach((it, idx) => {
          if (store.answers[it.id] && store.answers[it.id] !== it.correctAnswer) {
            delete store.answers[it.id];
            if (firstWrong < 0) firstWrong = idx;
          }
        });
        saveStore(store);
        if (firstWrong >= 0) ui.currentIdx = firstWrong;
        render();
        return;
      }

      if (e.target.closest('#dlbResetScopeBtn')) {
        if (!confirm('هل تريد تصفير إجاباتك في هذا القسم؟')) return;
        getWeekScopedItems().forEach((it) => { delete store.answers[it.id]; });
        saveStore(store);
        ui.currentIdx = 0;
        render();
      }
    };

    activeKeyHandler = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (containerEl.offsetParent === null) return;
      const meta = TYPE_META[ui.activeType];
      if (!meta || !meta.isObjective || ui.viewMode !== 'single') return;
      const scoped = getWeekScopedItems();
      const item = scoped[ui.currentIdx];
      if (!item) return;

      const k = e.key.toUpperCase();
      if (item.k === 'm' && ['A', 'B', 'C', 'D'].includes(k)) {
        const idx = ['A', 'B', 'C', 'D'].indexOf(k);
        if (item.options[idx] !== undefined && !store.answers[item.id]) {
          selectAnswer(item, item.options[idx]);
        }
      } else if (item.k === 'f' && (k === 'T' || k === 'F')) {
        const val = k === 'T' ? 'True' : 'False';
        if (!store.answers[item.id]) selectAnswer(item, val);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (ui.currentIdx < scoped.length - 1) {
          ui.currentIdx++;
          render();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (ui.currentIdx > 0) {
          ui.currentIdx--;
          render();
        }
      }
    };
    document.addEventListener('keydown', activeKeyHandler);

    render();
    return { destroy: teardownActiveRuntime };
  }

  window.DL_PRACTICE_MOCK_DATA = {
    weeks: D,
    mockQuestions: MK,
    types: TYPES,
    totalPractice: PRACTICE_ITEMS.length,
    totalMock: MOCK_ITEMS.length
  };
  window.mountDlStudioScreen = mountDlStudioScreen;
  window.unmountDlStudioScreen = teardownActiveRuntime;
})();
