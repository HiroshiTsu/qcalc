# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,047、ページの関数の一番上の関数 1,839、共有の変数（let）118。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25113 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33496 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32491 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26548 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5972 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34421 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24857 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28003 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30237 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15137 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37353 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18563 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27218 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23942 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9970 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21246 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35581 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22935 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22018 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18786 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12508 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23734 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32084 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28450 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19350 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35272 | 146 | tools | 0480-tools-1.js |
| revShells | 18042 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18306 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5270 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15857 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12678 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2902 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1945 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1766 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11711 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1952 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2463 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28631 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9095 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28770 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32363 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1949 | 63 | 2 | keepLine, releaseKept |
| histSel | 1926 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1954 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13868 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1928 | 5 | 2 | memAdd, memOp |
| backupTip | 39570 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1926 | 4 | 2 | closeNews, showNews |
| fromBand | 1955 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5894 | 4 | 2 | commit, commitWork |
| stopping | 5894 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39635 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1954 | 2 | 2 | liveCell, liveCellOff |
| refitT | 956 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1042 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3712 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5894 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13189 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13868 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38253 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38875 | 1 | 2 | fileSaved, saveText |
| S | 1005 | 80 | 1 | openSettings |
| NF | 1074 | 46 | 1 | applyNumFmt |
| commaMode | 1074 | 32 | 1 | applyNumFmt |
| engineReady | 3712 | 13 | 1 | tryEngine |
| ansNos | 1784 | 10 | 1 | setAnsNos |
| PRO | 1324 | 6 | 1 | proChanged |
| dualKeys | 2463 | 6 | 1 | applyDualKeys |
| rpnKeys | 2418 | 5 | 1 | buildKeypad |
| digitsSeen | 29646 | 4 | 1 | digitsMark |
| histQuery | 1926 | 3 | 1 | closeHistSearch |
| histReveal | 1958 | 3 | 1 | revealHistLine |
| histTouching | 1968 | 3 | 1 | histTouchEnd |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37765 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2577 | 2 | 1 | progBand |
| rpnEl | 2777 | 2 | 1 | rpnPaint |
| previewTimer | 3712 | 2 | 1 | exprChanged |
| busyTimer | 5894 | 2 | 1 | commitWork |
| flashTimer | 6265 | 2 | 1 | flashRecorded |
| iRad | 16272 | 2 | 1 | computeCurveSolid |
| engineError | 37765 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 956 | 1 | 1 | applyTextSize |
| tapRef | 1952 | 1 | 1 | insertResult |
| liveRes | 1953 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 934 | 1 | — | 0040-settings.js |
| clampText | 935 | 1 | — | 0040-settings.js |
| textFactor | 936 | 1 | — | 0040-settings.js |
| textScale | 937 | 1 | — | 0040-settings.js |
| histScale | 938 | 1 | — | 0040-settings.js |
| wrapMode | 946 | 1 | — | 0040-settings.js |
| wrapChars | 947 | 1 | — | 0040-settings.js |
| applyWrap | 948 | 5 | — | 0040-settings.js |
| applyTextSize | 957 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 973 | 5 | refitT | 0040-settings.js |
| setTextFactor | 980 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1056 | 4 | — | 0050-number-format.js |
| localeFormat | 1063 | 11 | — | 0050-number-format.js |
| groupLike | 1081 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1096 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1138 | 14 | — | 0050-number-format.js |
| isDigit | 1152 | 1 | — | 0050-number-format.js |
| dotInComma | 1154 | 1 | — | 0050-number-format.js |
| ungroupDots | 1160 | 5 | — | 0050-number-format.js |
| unApart | 1168 | 1 | — | 0050-number-format.js |
| toInternal | 1169 | 12 | — | 0050-number-format.js |
| basedPoint | 1182 | 1 | — | 0050-number-format.js |
| toDisplay | 1187 | 1 | — | 0050-number-format.js |
| answerDisplay | 1189 | 1 | — | 0050-number-format.js |
| withSigns | 1190 | 7 | — | 0050-number-format.js |
| displayed | 1197 | 8 | — | 0050-number-format.js |
| mathSource | 1222 | 13 | — | 0050-number-format.js |
| commaMath | 1236 | 17 | — | 0050-number-format.js |
| decSign | 1254 | 1 | — | 0050-number-format.js |
| digitSpaces | 1257 | 1 | — | 0050-number-format.js |
| barsProblem | 1261 | 5 | — | 0050-number-format.js |
| givenExpr | 1268 | 4 | — | 0050-number-format.js |
| formatProblem | 1273 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1325 | 8 | — | 0060-pro.js |
| proOffered | 1333 | 1 | — | 0060-pro.js |
| hasPro | 1334 | 1 | — | 0060-pro.js |
| proGate | 1405 | 6 | — | 0060-pro.js |
| maxPrecision | 1411 | 1 | — | 0060-pro.js |
| try3dLeft | 1421 | 4 | — | 0060-pro.js |
| can3d | 1425 | 1 | — | 0060-pro.js |
| may3d | 1427 | 1 | — | 0060-pro.js |
| open3dOk | 1429 | 6 | — | 0060-pro.js |
| startTry3d | 1435 | 6 | — | 0060-pro.js |
| endTry3d | 1442 | 7 | — | 0060-pro.js |
| showTry3d | 1449 | 1 | — | 0060-pro.js |
| trycadLeft | 1454 | 1 | — | 0060-pro.js |
| trycadMark | 1458 | 1 | — | 0060-pro.js |
| trycadWasOn | 1459 | 1 | — | 0060-pro.js |
| cadOk | 1460 | 12 | — | 0060-pro.js |
| endTrycad | 1472 | 6 | — | 0060-pro.js |
| left3d | 1480 | 6 | — | 0060-pro.js |
| reviewApi | 1510 | 4 | — | 0060-pro.js |
| reviewRec | 1514 | 1 | — | 0060-pro.js |
| installTime | 1522 | 6 | — | 0060-pro.js |
| reviewWhy | 1529 | 22 | — | 0060-pro.js |
| reviewMoment | 1552 | 6 | — | 0060-pro.js |
| askReview | 1558 | 6 | — | 0060-pro.js |
| reviewNote | 1564 | 1 | — | 0060-pro.js |
| noteUse | 1570 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1575 | 9 | — | 0060-pro.js |
| reviewDone | 1585 | 7 | — | 0060-pro.js |
| decimalsOnly | 1599 | 1 | — | 0060-pro.js |
| withFraction | 1601 | 1 | — | 0060-pro.js |
| optsFor | 1602 | 4 | — | 0060-pro.js |
| addNotes | 1609 | 4 | — | 0060-pro.js |
| exactBeside | 1616 | 4 | — | 0060-pro.js |
| plainerForms | 1620 | 19 | — | 0060-pro.js |
| engineOpts | 1639 | 7 | — | 0060-pro.js |
| timeLimit | 1671 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1689 | 14 | — | 0070-history.js |
| histLineCheck | 1731 | 16 | — | 0070-history.js |
| validAnsNo | 1747 | 1 | — | 0070-history.js |
| histNoOf | 1765 | 1 | — | 0070-history.js |
| numberLines | 1768 | 6 | histNo | 0070-history.js |
| ansSkip | 1783 | 1 | — | 0070-history.js |
| setAnsNos | 1792 | 4 | ansNos | 0070-history.js |
| ansOf | 1798 | 13 | — | 0070-history.js |
| ansFollowHistory | 1813 | 9 | — | 0070-history.js |
| ansOfNow | 1823 | 7 | — | 0070-history.js |
| keepAsAns | 1832 | 15 | — | 0070-history.js |
| ansAgain | 1847 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1870 | 6 | — | 0070-history.js |
| ansNowAt | 1877 | 6 | — | 0070-history.js |
| toAsk | 1898 | 1 | — | 0070-history.js |
| askUses | 1899 | 16 | — | 0070-history.js |
| saveHistoryNow | 1916 | 1 | — | 0070-history.js |
| trimHistory | 1919 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1978 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1984 | 1 | — | 0080-elements-1.js |
| histUser | 1985 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1986 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2012 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2053 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2059 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2080 | 1 | — | 0080-elements-1.js |
| pinchApply | 2083 | 9 | — | 0080-elements-1.js |
| freezeLong | 2096 | 9 | — | 0080-elements-1.js |
| thawLong | 2105 | 1 | — | 0080-elements-1.js |
| bindPinch | 2106 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2216 | 1 | — | 0080-elements-1.js |
| makeKey | 2255 | 50 | — | 0080-elements-1.js |
| bindPress | 2308 | 25 | — | 0080-elements-1.js |
| openVarPop | 2336 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2349 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2355 | 1 | — | 0080-elements-1.js |
| symPage | 2359 | 23 | — | 0080-elements-1.js |
| symFindKey | 2384 | 1 | — | 0080-elements-1.js |
| openSymFind | 2385 | 14 | — | 0080-elements-1.js |
| symFields | 2401 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2419 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2465 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2488 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2489 | 12 | — | 0080-elements-1.js |
| setPage | 2501 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2514 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2527 | 9 | — | 0080-elements-1.js |
| progOn | 2547 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2548 | 4 | — | 0080-elements-1.js |
| progType | 2553 | 7 | — | 0080-elements-1.js |
| progInt | 2561 | 5 | — | 0080-elements-1.js |
| progParts | 2566 | 11 | — | 0080-elements-1.js |
| progBand | 2578 | 10 | progEl | 0080-elements-1.js |
| progSave | 2588 | 1 | — | 0080-elements-1.js |
| rpnClean | 2604 | 10 | — | 0080-elements-1.js |
| rpnItem | 2615 | 8 | — | 0080-elements-1.js |
| rpnLine | 2624 | 1 | — | 0080-elements-1.js |
| rpnFill | 2626 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2633 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2640 | 1 | — | 0080-elements-1.js |
| rpnSave | 2642 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2643 | 1 | — | 0080-elements-1.js |
| rpnKey | 2647 | 7 | — | 0080-elements-1.js |
| rpnArg | 2657 | 14 | — | 0080-elements-1.js |
| rpnWork | 2674 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2684 | 1 | — | 0080-elements-1.js |
| rpnTake | 2685 | 16 | — | 0080-elements-1.js |
| rpnOp | 2701 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2726 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2737 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2748 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2754 | 7 | — | 0080-elements-1.js |
| rpnShown | 2765 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2778 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2807 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2810 | 6 | — | 0080-elements-1.js |
| progRefresh | 2817 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2822 | 37 | — | 0080-elements-1.js |
| stepArrow | 2862 | 1 | — | 0080-elements-1.js |
| setExpr | 2894 | 5 | — | 0080-elements-1.js |
| nfOpts | 2903 | 1 | — | 0080-elements-1.js |
| tgt | 2907 | 1 | — | 0080-elements-1.js |
| boxed | 2907 | 1 | — | 0080-elements-1.js |
| targetChanged | 2910 | 1 | — | 0080-elements-1.js |
| boxSelected | 2912 | 1 | — | 0080-elements-1.js |
| stepOver | 2914 | 1 | — | 0080-elements-1.js |
| insert | 2915 | 41 | — | 0080-elements-1.js |
| naturalKey | 2961 | 17 | — | 0080-elements-1.js |
| naturalMove | 2980 | 11 | — | 0080-elements-1.js |
| mlOn | 2999 | 1 | — | 0080-elements-1.js |
| mlSetup | 3009 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3040 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3042 | 1 | — | 0080-elements-1.js |
| mlFromField | 3046 | 23 | — | 0080-elements-1.js |
| mlPlain | 3069 | 5 | — | 0080-elements-1.js |
| mlChanged | 3076 | 9 | — | 0080-elements-1.js |
| mlText | 3085 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3086 | 2 | — | 0080-elements-1.js |
| mlWords | 3089 | 5 | — | 0080-elements-1.js |
| mlInsert | 3095 | 15 | — | 0080-elements-1.js |
| mlAction | 3111 | 8 | — | 0080-elements-1.js |
| action | 3119 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3210 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3324 | 14 | — | 0080-elements-1.js |
| autosize | 3338 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3360 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3367 | 15 | — | 0080-elements-1.js |
| revealX | 3382 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3405 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3444 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3445 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3481 | 1 | — | 0086-key-modes.js |
| kmParen | 3483 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3489 | 5 | — | 0086-key-modes.js |
| kmBuild | 3494 | 12 | — | 0086-key-modes.js |
| firstModes | 3515 | 5 | — | 0086-key-modes.js |
| kmTitle | 3528 | 1 | — | 0086-key-modes.js |
| kmChoose | 3529 | 5 | — | 0086-key-modes.js |
| kmSet | 3534 | 5 | — | 0086-key-modes.js |
| kmSync | 3540 | 24 | — | 0086-key-modes.js |
| kmLeave | 3565 | 1 | — | 0086-key-modes.js |
| focusExpr | 3566 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3580 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3600 | 9 | — | 0090-elements-2.js |
| givenRead | 3616 | 61 | — | 0090-elements-2.js |
| stopped | 3678 | 1 | — | 0090-elements-2.js |
| partOnly | 3680 | 14 | — | 0090-elements-2.js |
| leftOver | 3695 | 4 | — | 0090-elements-2.js |
| normalizeField | 3702 | 7 | — | 0090-elements-2.js |
| draftNow | 3714 | 1 | — | 0090-elements-2.js |
| syncTyping | 3755 | 1 | — | 0090-elements-2.js |
| widthsNow | 3760 | 1 | — | 0090-elements-2.js |
| exprChanged | 3763 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3787 | 1 | — | 0090-elements-2.js |
| asRead | 3788 | 1 | — | 0090-elements-2.js |
| treeProblem | 3811 | 30 | — | 0090-elements-2.js |
| isOpen | 3842 | 1 | — | 0090-elements-2.js |
| updateMathView | 3846 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3879 | 9 | — | 0090-elements-2.js |
| mathMarks | 3891 | 9 | — | 0090-elements-2.js |
| naturalSource | 3906 | 8 | — | 0090-elements-2.js |
| revealAt | 3914 | 10 | — | 0090-elements-2.js |
| revealIn | 3925 | 5 | — | 0090-elements-2.js |
| inputNotes | 3976 | 72 | — | 0090-elements-2.js |
| withNotes | 4050 | 10 | — | 0090-elements-2.js |
| previewFor | 4062 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4087 | 9 | — | 0090-elements-2.js |
| previewRefs | 4099 | 9 | — | 0090-elements-2.js |
| stopPreview | 4110 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4111 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4150 | 17 | — | 0090-elements-2.js |
| resultOf | 4169 | 1 | — | 0090-elements-2.js |
| shownText | 4170 | 6 | — | 0090-elements-2.js |
| displayResult | 4176 | 7 | — | 0090-elements-2.js |
| typedAgain | 4187 | 5 | — | 0090-elements-2.js |
| copyResultText | 4192 | 5 | — | 0090-elements-2.js |
| latexOf | 4200 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4234 | 20 | — | 0090-elements-2.js |
| ungroupText | 4256 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4262 | 4 | — | 0090-elements-2.js |
| resultText | 4266 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4277 | 40 | — | 0090-elements-2.js |
| supText | 4330 | 1 | — | 0090-elements-2.js |
| topApprox | 4332 | 13 | — | 0090-elements-2.js |
| answerWords | 4348 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4356 | 1 | — | 0090-elements-2.js |
| solved | 4357 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4360 | 1 | — | 0090-elements-2.js |
| resultLines | 4370 | 7 | — | 0090-elements-2.js |
| hasUnits | 4378 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4386 | 7 | — | 0090-elements-2.js |
| numberNodes | 4396 | 41 | — | 0090-elements-2.js |
| plainInto | 4438 | 14 | — | 0090-elements-2.js |
| groupText | 4458 | 14 | — | 0090-elements-2.js |
| mathWords | 4476 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4540 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4571 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4608 | 13 | — | 0090-elements-2.js |
| showResult | 4622 | 9 | — | 0090-elements-2.js |
| nearFit | 4631 | 12 | — | 0090-elements-2.js |
| showOnly | 4643 | 20 | — | 0090-elements-2.js |
| showReply | 4663 | 1 | — | 0090-elements-2.js |
| fitLines | 4666 | 37 | — | 0090-elements-2.js |
| isMathWord | 4706 | 1 | — | 0090-elements-2.js |
| mathResult | 4709 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4924 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4925 | 6 | — | 0090-elements-2.js |
| argName | 5011 | 8 | — | 0090-elements-2.js |
| argNames | 5019 | 1 | — | 0090-elements-2.js |
| kindText | 5020 | 7 | — | 0090-elements-2.js |
| lineMessage | 5030 | 1 | — | 0090-elements-2.js |
| localMessage | 5031 | 1 | — | 0090-elements-2.js |
| engineMessage | 5032 | 16 | — | 0090-elements-2.js |
| sayable | 5056 | 1 | — | 0090-elements-2.js |
| POLE | 5057 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5058 | 1 | — | 0090-elements-2.js |
| typedCall | 5060 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5064 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5075 | 1 | — | 0100-giac-1.js |
| casKind | 5079 | 4 | — | 0100-giac-1.js |
| lateReply | 5083 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5085 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5098 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5099 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5109 | 7 | — | 0100-giac-1.js |
| casHint | 5117 | 13 | — | 0100-giac-1.js |
| casLoad | 5133 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5137 | 9 | — | 0100-giac-1.js |
| casFailText | 5148 | 1 | — | 0100-giac-1.js |
| casPlain | 5155 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5156 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5161 | 6 | — | 0100-giac-1.js |
| casChecks | 5170 | 1 | — | 0100-giac-1.js |
| casSame | 5171 | 1 | — | 0100-giac-1.js |
| casClose | 5171 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5172 | 1 | — | 0100-giac-1.js |
| casCheck | 5172 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5179 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5209 | 21 | — | 0100-giac-1.js |
| casAngled | 5235 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5241 | 16 | — | 0100-giac-1.js |
| casSigned | 5260 | 9 | — | 0100-giac-1.js |
| casTry | 5270 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5418 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5441 | 65 | — | 0100-giac-1.js |
| whyNone | 5507 | 6 | — | 0100-giac-1.js |
| topArgs | 5514 | 10 | — | 0100-giac-1.js |
| orderNote | 5526 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5529 | 1 | — | 0100-giac-1.js |
| engineForm | 5530 | 1 | — | 0100-giac-1.js |
| exactAgain | 5541 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5552 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5590 | 15 | — | 0100-giac-1.js |
| quantityName | 5605 | 1 | — | 0100-giac-1.js |
| dimText | 5607 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5619 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5629 | 11 | — | 0100-giac-1.js |
| targetOf | 5641 | 19 | — | 0100-giac-1.js |
| dimSum | 5661 | 1 | — | 0100-giac-1.js |
| powersOf | 5662 | 1 | — | 0100-giac-1.js |
| sourceOf | 5664 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5683 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5684 | 1 | — | 0100-giac-1.js |
| otherKind | 5685 | 1 | — | 0100-giac-1.js |
| nearKind | 5688 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5746 | 25 | — | 0100-giac-1.js |
| showPreview | 5779 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5789 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5790 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5791 | 39 | — | 0100-giac-1.js |
| inchHint | 5833 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5847 | 1 | — | 0100-giac-1.js |
| symbolNote | 5850 | 21 | — | 0100-giac-1.js |
| inNote | 5872 | 4 | — | 0100-giac-1.js |
| inchNote | 5876 | 10 | — | 0100-giac-1.js |
| cutMessage | 5887 | 6 | — | 0100-giac-1.js |
| STARTING | 5894 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5909 | 1 | — | 0100-giac-1.js |
| fieldStep | 5910 | 1 | — | 0100-giac-1.js |
| later | 5911 | 1 | — | 0100-giac-1.js |
| waits | 5912 | 1 | — | 0100-giac-1.js |
| commit | 5933 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5952 | 5 | — | 0100-giac-1.js |
| unanswered | 5959 | 7 | — | 0100-giac-1.js |
| exactCame | 5969 | 3 | — | 0100-giac-1.js |
| commitWork | 5972 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6257 | 1 | — | 0100-giac-1.js |
| keptStale | 6258 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6262 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6266 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6277 | 11 | — | 0100-giac-1.js |
| keepLine | 6288 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6329 | 20 | — | 0100-giac-1.js |
| releaseKept | 6351 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6384 | 1 | — | 0100-giac-1.js |
| keptCut | 6391 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6442 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6467 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6500 | 16 | — | 0100-giac-1.js |
| definitionKept | 6518 | 23 | — | 0100-giac-1.js |
| definitionMade | 6541 | 11 | — | 0100-giac-1.js |
| setInput | 6552 | 13 | — | 0100-giac-1.js |
| hasAns | 6571 | 1 | — | 0110-giac-2.js |
| ansResolved | 6572 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6593 | 7 | — | 0110-giac-2.js |
| announce | 6625 | 7 | — | 0110-giac-2.js |
| formBoxes | 6655 | 1 | — | 0110-giac-2.js |
| cfRow | 6657 | 1 | — | 0110-giac-2.js |
| cfCol | 6658 | 1 | — | 0110-giac-2.js |
| cfOp | 6659 | 1 | — | 0110-giac-2.js |
| cfBig | 6660 | 1 | — | 0110-giac-2.js |
| cfT | 6661 | 1 | — | 0110-giac-2.js |
| cfLbl | 6662 | 1 | — | 0110-giac-2.js |
| textWidth | 6762 | 1 | — | 0110-giac-2.js |
| cfTeX | 6764 | 1 | — | 0110-giac-2.js |
| renderTeX | 6765 | 4 | — | 0110-giac-2.js |
| scanBox | 6773 | 11 | — | 0110-giac-2.js |
| boxText | 6785 | 5 | — | 0110-giac-2.js |
| asUnknown | 6793 | 5 | — | 0110-giac-2.js |
| formUnknown | 6801 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6803 | 9 | — | 0110-giac-2.js |
| formVar | 6813 | 5 | — | 0110-giac-2.js |
| formValue | 6818 | 10 | — | 0110-giac-2.js |
| eqNames | 6829 | 4 | — | 0110-giac-2.js |
| countEq | 6833 | 1 | — | 0110-giac-2.js |
| formProblems | 6835 | 36 | — | 0110-giac-2.js |
| formMissing | 6872 | 9 | — | 0110-giac-2.js |
| openForm | 6882 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7005 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7067 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7091 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7141 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7145 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7180 | 7 | — | 0110-giac-2.js |
| showCellPos | 7187 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7192 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7221 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7231 | 1 | — | 0110-giac-2.js |
| buildEquations | 7232 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7266 | 2 | — | 0110-giac-2.js |
| removeEquation | 7268 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7279 | 6 | — | 0110-giac-2.js |
| eqSide | 7286 | 5 | — | 0110-giac-2.js |
| solveExpr | 7291 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7305 | 4 | — | 0110-giac-2.js |
| closeForm | 7309 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7321 | 4 | — | 0110-giac-2.js |
| focusBox | 7328 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7337 | 11 | — | 0110-giac-2.js |
| formEnter | 7351 | 17 | — | 0110-giac-2.js |
| formChanged | 7368 | 68 | — | 0110-giac-2.js |
| revealResult | 7440 | 14 | — | 0110-giac-2.js |
| formInsert | 7455 | 16 | — | 0110-giac-2.js |
| formCalculate | 7471 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7504 | 8 | — | 0110-giac-2.js |
| formRestore | 7512 | 8 | — | 0110-giac-2.js |
| formRemember | 7521 | 19 | — | 0110-giac-2.js |
| keepDraft | 7543 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7548 | 5 | — | 0110-giac-2.js |
| formStep | 7554 | 14 | — | 0110-giac-2.js |
| formClear | 7568 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7579 | 23 | — | 0110-giac-2.js |
| matrixCells | 7603 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7613 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7626 | 8 | — | 0110-giac-2.js |
| tableIn | 7643 | 18 | — | 0110-giac-2.js |
| splitRow | 7661 | 1 | — | 0110-giac-2.js |
| pasteValue | 7677 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7685 | 10 | — | 0110-giac-2.js |
| pastedValues | 7696 | 7 | — | 0110-giac-2.js |
| pastedCells | 7704 | 8 | — | 0110-giac-2.js |
| pasteText | 7714 | 6 | — | 0110-giac-2.js |
| clipApi | 7723 | 1 | — | 0110-giac-2.js |
| clipShow | 7726 | 4 | — | 0110-giac-2.js |
| clipLook | 7730 | 8 | — | 0110-giac-2.js |
| clipPaste | 7738 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7751 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7820 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7829 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7858 | 27 | — | 0110-giac-2.js |
| parseBlock | 7886 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7900 | 21 | — | 0110-giac-2.js |
| formPaste | 7921 | 28 | — | 0110-giac-2.js |
| splitTop | 7951 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7962 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8005 | 9 | — | 0110-giac-2.js |
| hasX | 8020 | 1 | — | 0110-giac-2.js |
| r6 | 8021 | 1 | — | 0110-giac-2.js |
| eqVars | 8022 | 4 | — | 0110-giac-2.js |
| formGraphable | 8026 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8046 | 12 | — | 0110-giac-2.js |
| around | 8058 | 1 | — | 0110-giac-2.js |
| pairText | 8060 | 1 | — | 0110-giac-2.js |
| formGraph | 8061 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8145 | 11 | — | 0120-giac-3.js |
| plotSystem | 8157 | 15 | — | 0120-giac-3.js |
| matrixRows | 8183 | 15 | — | 0120-giac-3.js |
| graphRoute | 8198 | 39 | — | 0120-giac-3.js |
| graphOf | 8237 | 23 | — | 0120-giac-3.js |
| graphLabel | 8261 | 2 | — | 0120-giac-3.js |
| plottable | 8268 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8280 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8297 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8304 | 1 | — | 0120-giac-3.js |
| beforeClose | 8306 | 4 | — | 0120-giac-3.js |
| selectBox | 8312 | 17 | — | 0120-giac-3.js |
| firstPart | 8331 | 1 | — | 0120-giac-3.js |
| referenceParts | 8345 | 1 | — | 0120-giac-3.js |
| referenceText | 8346 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8347 | 1 | — | 0120-giac-3.js |
| lineRefs | 8349 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8350 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8377 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8399 | 1 | — | 0120-giac-3.js |
| asValue | 8402 | 1 | — | 0120-giac-3.js |
| refsPut | 8404 | 23 | — | 0120-giac-3.js |
| putAns | 8433 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8444 | 1 | — | 0120-giac-3.js |
| isOwnName | 8455 | 1 | — | 0120-giac-3.js |
| ansApart | 8456 | 1 | — | 0120-giac-3.js |
| ansFixed | 8457 | 12 | — | 0120-giac-3.js |
| ansNot | 8469 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8484 | 1 | — | 0120-giac-3.js |
| hasConstant | 8517 | 4 | — | 0120-giac-3.js |
| madeFunction | 8522 | 1 | — | 0120-giac-3.js |
| rowValue | 8524 | 10 | — | 0120-giac-3.js |
| wrapValue | 8539 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8542 | 7 | — | 0120-giac-3.js |
| roundHowText | 8550 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8556 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8562 | 1 | — | 0120-giac-3.js |
| sureZeros | 8567 | 6 | — | 0120-giac-3.js |
| endsOf | 8574 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8578 | 1 | — | 0120-giac-3.js |
| farFrom | 8580 | 8 | — | 0120-giac-3.js |
| halfUlp | 8589 | 1 | — | 0120-giac-3.js |
| keptValue | 8597 | 11 | — | 0120-giac-3.js |
| applyUnc | 8610 | 1 | — | 0120-giac-3.js |
| settlePM | 8615 | 1 | — | 0120-giac-3.js |
| settleUnc | 8620 | 24 | — | 0120-giac-3.js |
| pmRight | 8661 | 1 | — | 0120-giac-3.js |
| lossKind | 8662 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8677 | 1 | — | 0120-giac-3.js |
| lossFound | 8681 | 18 | — | 0120-giac-3.js |
| settleLoss | 8701 | 35 | — | 0120-giac-3.js |
| lossPreview | 8738 | 6 | — | 0120-giac-3.js |
| decParts | 8746 | 1 | — | 0120-giac-3.js |
| sigDigits | 8748 | 1 | — | 0120-giac-3.js |
| roundSig | 8750 | 1 | — | 0120-giac-3.js |
| decAgree | 8752 | 1 | — | 0120-giac-3.js |
| curPrecision | 8754 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8758 | 1 | — | 0120-giac-3.js |
| ansBack | 8774 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8791 | 1 | — | 0120-giac-3.js |
| bigGet | 8797 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8800 | 1 | — | 0120-giac-3.js |
| bigTried | 8801 | 1 | — | 0120-giac-3.js |
| hpGet | 8802 | 1 | — | 0120-giac-3.js |
| selUnc | 8806 | 5 | — | 0120-giac-3.js |
| lineUsable | 8812 | 1 | — | 0120-giac-3.js |
| refApprox | 8814 | 7 | — | 0120-giac-3.js |
| refineRefs | 8825 | 36 | — | 0120-giac-3.js |
| askExact | 8871 | 8 | — | 0120-giac-3.js |
| askValue | 8879 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8895 | 23 | — | 0120-giac-3.js |
| knowSure | 8920 | 26 | — | 0120-giac-3.js |
| sureRefs | 8947 | 6 | — | 0120-giac-3.js |
| lineAgain | 8958 | 1 | — | 0120-giac-3.js |
| ungrouped | 8959 | 1 | — | 0120-giac-3.js |
| bigExact | 8960 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9001 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9013 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9019 | 4 | — | 0120-giac-3.js |
| insertResult | 9024 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9062 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9071 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9073 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9079 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9080 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9088 | 1 | — | 0120-giac-3.js |
| renderHistory | 9096 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9135 | 6 | — | 0120-giac-3.js |
| drawOlder | 9141 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9158 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9162 | 12 | — | 0120-giac-3.js |
| seenExpr | 9175 | 1 | — | 0120-giac-3.js |
| historyItem | 9177 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9242 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9268 | 16 | — | 0120-giac-3.js |
| oneItems | 9291 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9292 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9293 | 11 | — | 0120-giac-3.js |
| oneLines | 9304 | 19 | — | 0120-giac-3.js |
| edgeFade | 9325 | 6 | — | 0120-giac-3.js |
| fadeSel | 9335 | 1 | — | 0120-giac-3.js |
| fadesIn | 9336 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9349 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9362 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9396 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9418 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9419 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9427 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9462 | 1 | — | 0120-giac-3.js |
| historyMenu | 9463 | 93 | — | 0120-giac-3.js |
| functionOfX | 9558 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9567 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9582 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9641 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9651 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9663 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9678 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9683 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9696 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9698 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9711 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9714 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9735 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9741 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9742 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9749 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9779 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9780 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9784 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9803 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9922 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9970 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10159 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10222 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10257 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10278 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11392 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11406 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11415 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11416 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11437 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11438 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11450 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11460 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11522 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11562 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11695 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11732 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11739 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11740 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11752 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11753 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11754 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11755 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11761 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11790 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11802 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11811 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11827 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11881 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11922 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11931 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11940 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11949 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11959 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11975 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11983 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11989 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12005 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12009 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12021 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12022 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12024 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12027 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12033 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12049 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12050 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12052 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12059 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12080 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12091 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12102 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12125 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12135 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12145 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12152 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12160 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12161 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12210 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12214 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12226 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12280 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12292 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12310 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12311 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12312 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12312 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12312 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12316 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12327 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12328 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12334 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12351 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12358 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12369 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12377 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12405 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12407 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12421 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12436 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12469 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12483 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12490 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12491 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12503 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12508 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12670 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12680 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12698 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12707 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12728 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12734 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12755 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12761 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12771 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12786 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12819 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12824 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12863 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12891 | 4 | — | 0150-a-line-of-the.js |
| layers | 12895 | 17 | — | 0150-a-line-of-the.js |
| panel | 12914 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12959 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13034 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13065 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13082 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13133 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13163 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13190 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13195 | 14 | — | 0160-examples.js |
| runStarter | 13209 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13219 | 1 | — | 0160-examples.js |
| useExample | 13361 | 4 | — | 0160-examples.js |
| openExamples | 13365 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13401 | 8 | — | 0170-catalogs.js |
| readCatalog | 13416 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13482 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13490 | 7 | — | 0170-catalogs.js |
| catName | 13538 | 1 | — | 0170-catalogs.js |
| openCatalog | 13708 | 67 | — | 0170-catalogs.js |
| localName | 13780 | 8 | — | 0170-catalogs.js |
| catalogRow | 13788 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13828 | 6 | — | 0170-catalogs.js |
| argSep | 13836 | 1 | — | 0170-catalogs.js |
| syntaxText | 13837 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13848 | 4 | — | 0170-catalogs.js |
| useItem | 13852 | 5 | — | 0170-catalogs.js |
| unitText | 13895 | 5 | — | 0170-catalogs.js |
| loadSugData | 13900 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13907 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13935 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13951 | 15 | — | 0170-catalogs.js |
| unitsIn | 13968 | 14 | — | 0170-catalogs.js |
| unitNote | 13982 | 1 | — | 0170-catalogs.js |
| conversionChips | 14022 | 13 | — | 0170-catalogs.js |
| nameChips | 14037 | 40 | — | 0170-catalogs.js |
| ownChips | 14078 | 7 | — | 0170-catalogs.js |
| unitCategory | 14086 | 4 | — | 0170-catalogs.js |
| showSuggest | 14090 | 11 | — | 0170-catalogs.js |
| applySuggest | 14102 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14128 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14170 | 62 | — | 0170-catalogs.js |
| argContext | 14238 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14256 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14293 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14327 | 1 | — | 0180-plot.js |
| topParts | 14329 | 12 | — | 0180-plot.js |
| topEquals | 14342 | 9 | — | 0180-plot.js |
| polarText | 14352 | 1 | — | 0180-plot.js |
| lineItems | 14354 | 28 | — | 0180-plot.js |
| equal2dKey | 14386 | 1 | — | 0180-plot.js |
| equal2dFor | 14387 | 9 | — | 0180-plot.js |
| plotItems | 14396 | 7 | — | 0180-plot.js |
| itemDefines | 14406 | 1 | — | 0180-plot.js |
| boxKind | 14421 | 1 | — | 0180-plot.js |
| tRange | 14423 | 1 | — | 0180-plot.js |
| sampleCurve | 14425 | 28 | — | 0180-plot.js |
| marchCells | 14455 | 48 | — | 0180-plot.js |
| gridAxis | 14503 | 1 | — | 0180-plot.js |
| computeImplicit | 14505 | 50 | — | 0180-plot.js |
| implicitWindow | 14556 | 8 | — | 0180-plot.js |
| shownExpr | 14567 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14579 | 1 | — | 0190-sliders.js |
| fkLetters | 14582 | 4 | — | 0190-sliders.js |
| sliderLetters | 14586 | 10 | — | 0190-sliders.js |
| withSliders | 14597 | 4 | — | 0190-sliders.js |
| sliderOf | 14604 | 9 | — | 0190-sliders.js |
| sliderSet | 14613 | 5 | — | 0190-sliders.js |
| sliderValues | 14618 | 5 | — | 0190-sliders.js |
| sliderShown | 14623 | 1 | — | 0190-sliders.js |
| sliderBox | 14626 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14754 | 22 | — | 0190-sliders.js |
| sliderGif | 14778 | 39 | — | 0190-sliders.js |
| frameWithBand | 14818 | 12 | — | 0190-sliders.js |
| closedCurve | 14832 | 6 | — | 0190-sliders.js |
| selfCrossings | 14844 | 35 | — | 0190-sliders.js |
| crossesItself | 14879 | 40 | — | 0190-sliders.js |
| polarCover | 14928 | 42 | — | 0190-sliders.js |
| overlapShare | 14970 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15010 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15041 | 1 | — | 0190-sliders.js |
| curveValue | 15042 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15063 | 23 | — | 0190-sliders.js |
| computeCurves | 15086 | 12 | — | 0190-sliders.js |
| curvesBox | 15099 | 8 | — | 0190-sliders.js |
| drawCurves | 15107 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15127 | 10 | — | 0190-sliders.js |
| openPlot | 15137 | 213 | — | 0190-sliders.js |
| openPlotWith | 15358 | 30 | — | 0190-sliders.js |
| askEngine | 15393 | 4 | — | 0190-sliders.js |
| askNumber | 15402 | 4 | — | 0190-sliders.js |
| askText | 15408 | 1 | — | 0190-sliders.js |
| withoutC | 15412 | 8 | — | 0190-sliders.js |
| applyPending | 15421 | 45 | — | 0190-sliders.js |
| compute | 15480 | 100 | — | 0190-sliders.js |
| autoView | 15580 | 50 | — | 0190-sliders.js |
| ctlRoom | 15631 | 4 | — | 0190-sliders.js |
| withoutRoom | 15636 | 5 | — | 0190-sliders.js |
| gifRoom | 15642 | 5 | — | 0190-sliders.js |
| niceStep | 15647 | 6 | — | 0190-sliders.js |
| fmt | 15654 | 7 | — | 0190-sliders.js |
| gridValues | 15663 | 8 | — | 0190-sliders.js |
| viewOk | 15672 | 4 | — | 0190-sliders.js |
| draw | 15676 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15787 | 27 | — | 0190-sliders.js |
| shortValue | 15816 | 10 | — | 0190-sliders.js |
| zoom | 15826 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15857 | 134 | — | 0190-sliders.js |
| showPoint | 15991 | 22 | — | 0190-sliders.js |
| setItems | 16014 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16046 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16094 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16095 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16100 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16119 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16123 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16124 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16139 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16168 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16182 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16207 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16278 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16282 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16294 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16308 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16314 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16323 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16349 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16367 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16391 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16403 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16412 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16417 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16425 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16445 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16468 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16476 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16478 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16492 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16520 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16526 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16550 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16570 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16593 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16599 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16607 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16629 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16660 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16666 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16676 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16708 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16728 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16730 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16740 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16758 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16766 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16775 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16805 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16817 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16830 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16832 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16837 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16843 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16844 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16846 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16847 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16854 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16864 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16872 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16924 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16945 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16950 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16958 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16973 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17005 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17074 | 65 | — | 0230-area.js |
| syncAreaBox | 17140 | 8 | — | 0230-area.js |
| setAreaOpen | 17150 | 11 | — | 0230-area.js |
| revToggled | 17163 | 11 | — | 0230-area.js |
| revFailed | 17182 | 6 | — | 0230-area.js |
| revLit | 17188 | 1 | — | 0230-area.js |
| revTo3d | 17189 | 25 | — | 0230-area.js |
| revHint | 17216 | 13 | — | 0230-area.js |
| revReady | 17231 | 7 | — | 0230-area.js |
| buildShapes | 17242 | 27 | — | 0230-area.js |
| buildShapes2d | 17269 | 1 | — | 0230-area.js |
| drawShape2d | 17272 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17284 | 23 | — | 0230-area.js |
| areaG | 17307 | 1 | — | 0230-area.js |
| areaTyped | 17311 | 1 | — | 0230-area.js |
| areaPairChanged | 17312 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17384 | 16 | — | 0230-area.js |
| findCrossings | 17404 | 52 | — | 0230-area.js |
| crossingsOver | 17459 | 12 | — | 0230-area.js |
| short | 17472 | 1 | — | 0230-area.js |
| splitRoots | 17474 | 8 | — | 0230-area.js |
| computeArea | 17485 | 12 | — | 0230-area.js |
| areaNotDrawn | 17498 | 10 | — | 0230-area.js |
| areaKey | 17509 | 4 | — | 0230-area.js |
| showAreaMode | 17513 | 7 | — | 0230-area.js |
| setAreaMode | 17520 | 11 | — | 0230-area.js |
| revealArea | 17532 | 9 | — | 0230-area.js |
| computeAreaOnly | 17542 | 95 | — | 0230-area.js |
| seriesY | 17639 | 11 | — | 0230-area.js |
| drawArea | 17650 | 88 | — | 0230-area.js |
| fmtK | 17739 | 5 | — | 0230-area.js |
| revState | 17745 | 4 | — | 0230-area.js |
| revUndoable | 17749 | 12 | — | 0230-area.js |
| revRestore | 17761 | 7 | — | 0230-area.js |
| revOpen | 17769 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17788 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17789 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17791 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17796 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17808 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17811 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17824 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17839 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17888 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17895 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17902 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17913 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17936 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17957 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17971 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17981 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17985 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18040 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18042 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18188 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18215 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18306 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18452 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18484 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18497 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18513 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18514 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18516 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18528 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18541 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18548 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18552 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18563 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18769 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18786 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18952 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18970 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18973 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18997 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19017 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19024 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19049 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19062 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19128 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19241 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19276 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19289 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19319 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19341 | 1 | — | 0260-volume.js |
| shapeTo3d | 19343 | 7 | — | 0260-volume.js |
| buildVolume3d | 19350 | 146 | — | 0260-volume.js |
| volumeAuto | 19498 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19510 | 7 | — | 0260-volume.js |
| drawSphere | 19519 | 26 | — | 0260-volume.js |
| clearVolume | 19546 | 8 | — | 0260-volume.js |
| setVolumeShade | 19556 | 15 | — | 0260-volume.js |
| solidNow | 19579 | 7 | — | 0260-volume.js |
| showSolidValues | 19586 | 17 | — | 0260-volume.js |
| solidRefresh | 19604 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19609 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19616 | 30 | — | 0260-volume.js |
| volumeSetup | 19647 | 10 | — | 0260-volume.js |
| realRegion | 19667 | 10 | — | 0260-volume.js |
| findRealRegion | 19677 | 58 | — | 0260-volume.js |
| signChanges | 19736 | 9 | — | 0260-volume.js |
| polar | 19745 | 1 | — | 0260-volume.js |
| regionExpr | 19748 | 6 | — | 0260-volume.js |
| regionNumeric | 19756 | 10 | — | 0260-volume.js |
| regionDigits | 19767 | 1 | — | 0260-volume.js |
| regionExact | 19773 | 1 | — | 0260-volume.js |
| regionIntegral | 19776 | 8 | — | 0260-volume.js |
| aboutValue | 19785 | 1 | — | 0260-volume.js |
| computeVolume | 19788 | 32 | — | 0260-volume.js |
| encOffer | 19823 | 9 | — | 0260-volume.js |
| computeSurface | 19834 | 71 | — | 0260-volume.js |
| encD | 19928 | 1 | — | 0260-volume.js |
| encGrid | 19930 | 5 | — | 0260-volume.js |
| encParts | 19936 | 22 | — | 0260-volume.js |
| encEdge | 19960 | 14 | — | 0260-volume.js |
| nearSimples | 19975 | 12 | — | 0260-volume.js |
| nearSimple | 19987 | 1 | — | 0260-volume.js |
| shiftSq | 19989 | 1 | — | 0260-volume.js |
| encValues | 19991 | 1 | — | 0260-volume.js |
| encRound | 19993 | 39 | — | 0260-volume.js |
| encRect | 20034 | 33 | — | 0260-volume.js |
| encSum | 20069 | 28 | — | 0260-volume.js |
| encNumeric | 20099 | 6 | — | 0260-volume.js |
| encText | 20106 | 12 | — | 0260-volume.js |
| encExpr | 20120 | 13 | — | 0260-volume.js |
| encIntegral | 20135 | 20 | — | 0260-volume.js |
| encRegion | 20158 | 34 | — | 0260-volume.js |
| computeEnclosed | 20193 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20283 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20284 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20297 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20309 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20330 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20332 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20432 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20505 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20522 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20522 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20524 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20532 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20547 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20555 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20561 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20596 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20606 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20618 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20702 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20708 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20717 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20796 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20798 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20807 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20832 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20863 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20929 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20949 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20962 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20973 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20974 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20980 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21038 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21039 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21039 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21040 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21041 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21080 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21094 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21095 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21101 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21125 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21134 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21169 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21176 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21179 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21186 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21204 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21211 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21239 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21245 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21246 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21436 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21449 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21499 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21507 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21523 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21557 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21575 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21576 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21583 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21589 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21601 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21606 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21621 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21640 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21661 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21711 | 10 | — | 0290-3d-plot-1.js |
| labText | 21722 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21725 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21726 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21737 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21752 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21757 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21776 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21791 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21820 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21822 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21824 | 1 | — | 0290-3d-plot-1.js |
| digits | 21826 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21836 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21840 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21847 | 29 | — | 0290-3d-plot-1.js |
| digText | 21877 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21886 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21888 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21890 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21894 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21906 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21986 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21995 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22011 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22018 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22193 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22220 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22249 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22270 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22282 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22295 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22308 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22366 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22369 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22398 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22476 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22507 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22548 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22593 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22600 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22606 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22615 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22620 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22626 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22627 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22628 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22632 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22633 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22634 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22642 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22694 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22718 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22775 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22805 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22838 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22862 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22869 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22928 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22935 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23146 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23165 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23208 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23211 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23212 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23214 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23218 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23224 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23339 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23388 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23408 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23543 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23556 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23613 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23734 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23899 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23942 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24143 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24164 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24166 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24177 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24196 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24227 | 1 | — | 0310-3d-plot-3.js |
| pp | 24229 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24232 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24239 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24249 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24256 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24294 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24334 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24342 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24349 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24379 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24381 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24388 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24405 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24419 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24494 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24609 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24679 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24708 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24761 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24786 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24845 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24857 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25109 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25113 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25900 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25913 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25934 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25965 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26185 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26186 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26188 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26197 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26202 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26210 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26211 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26217 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26228 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26229 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26242 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26275 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26289 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26309 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26332 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26356 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26376 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26393 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26398 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26404 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26418 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26419 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26444 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26470 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26484 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26508 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26521 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26548 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27092 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27098 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27102 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27103 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27104 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27110 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27129 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27187 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27191 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27197 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27205 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27218 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27423 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27480 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27483 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27486 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27487 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27488 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27514 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27521 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27533 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27542 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27562 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27585 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27591 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27595 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27614 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27652 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27696 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27730 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27732 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27733 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27739 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27741 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27753 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27766 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27778 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27789 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27808 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27821 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27843 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27850 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27862 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27867 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27912 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27940 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27955 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28003 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28251 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28276 | 14 | — | 0380-user-definitions.js |
| noteNames | 28291 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28310 | 8 | — | 0380-user-definitions.js |
| noArgument | 28319 | 1 | — | 0380-user-definitions.js |
| savedForm | 28321 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28326 | 30 | — | 0380-user-definitions.js |
| renameDef | 28360 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28371 | 5 | — | 0380-user-definitions.js |
| defsNow | 28427 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28433 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28449 | 1 | — | 0380-user-definitions.js |
| openDefs | 28450 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28605 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28613 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28632 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28667 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28678 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28679 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28691 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28698 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28707 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28711 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28759 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28771 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28792 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28804 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28817 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28830 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28831 | 31 | — | 0400-history-search-selection.js |
| selKey | 28867 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28868 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28892 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28917 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28925 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28954 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28961 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28975 | 15 | — | 0400-history-search-selection.js |
| putSum | 28991 | 35 | — | 0400-history-search-selection.js |
| selMore | 29026 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29064 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29069 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29081 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29082 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29098 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29107 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29144 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29158 | 7 | — | 0410-memory-keys.js |
| showMemory | 29165 | 12 | — | 0410-memory-keys.js |
| memOp | 29183 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29203 | 1 | — | 0410-memory-keys.js |
| memRecall | 29212 | 3 | — | 0410-memory-keys.js |
| memAdd | 29217 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29291 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29296 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29311 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29329 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29344 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29361 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29366 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29383 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29393 | 5 | — | 0420-what-is-new.js |
| CARDS | 29400 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29411 | 5 | — | 0420-what-is-new.js |
| closeNews | 29418 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29419 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29463 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29486 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29487 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29490 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29501 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29503 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29531 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29537 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29545 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29550 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29559 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29609 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29611 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29627 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29637 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29647 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29655 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29657 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29678 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29700 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29718 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29727 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29744 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29747 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29753 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29762 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29772 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29783 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29808 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29812 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29819 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29840 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29841 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29855 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29861 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29867 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29882 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29986 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29993 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30021 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30027 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30036 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30043 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30050 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30056 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30061 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30066 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30067 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30068 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30077 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30082 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30093 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30100 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30124 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30127 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30141 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30142 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30151 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30182 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30192 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30197 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30200 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30203 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30207 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30218 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30237 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30478 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30495 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30497 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30505 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30509 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30516 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30525 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30532 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30539 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30562 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30563 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30567 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30579 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30593 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30655 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30688 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30775 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30792 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30797 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30803 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30841 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30843 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30845 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30848 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30855 | 1 | — | 0440-everyday-calculations.js |
| grown | 30858 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30860 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30940 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30942 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30982 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30989 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31008 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31011 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31013 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31026 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31030 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31035 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31094 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31106 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31116 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31214 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31288 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31339 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31416 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31460 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31470 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31532 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31539 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31541 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31561 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31562 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31563 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31565 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31568 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31569 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31615 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31630 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31634 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31640 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31646 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31693 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31709 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31711 | 5 | — | 0460-statistics-1.js |
| statNum | 31717 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31732 | 5 | — | 0460-statistics-1.js |
| statVal | 31741 | 4 | — | 0460-statistics-1.js |
| statPlain | 31753 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31764 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31776 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31788 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31801 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31808 | 4 | — | 0460-statistics-1.js |
| statMedian | 31818 | 1 | — | 0460-statistics-1.js |
| statSum | 31822 | 5 | — | 0460-statistics-1.js |
| statDevs | 31829 | 4 | — | 0460-statistics-1.js |
| statOne | 31834 | 17 | — | 0460-statistics-1.js |
| allSame | 31854 | 1 | — | 0460-statistics-1.js |
| statLine | 31857 | 17 | — | 0460-statistics-1.js |
| statR2 | 31877 | 9 | — | 0460-statistics-1.js |
| statModels | 31887 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32012 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32026 | 1 | — | 0460-statistics-1.js |
| notePut | 32027 | 1 | — | 0460-statistics-1.js |
| noteSum | 32028 | 1 | — | 0460-statistics-1.js |
| cellPut | 32031 | 1 | — | 0460-statistics-1.js |
| cellSum | 32032 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32033 | 21 | — | 0460-statistics-1.js |
| slipKey | 32082 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32084 | 155 | — | 0460-statistics-1.js |
| importDecode | 32256 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32274 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32295 | 7 | — | 0460-statistics-1.js |
| importParse | 32303 | 33 | — | 0460-statistics-1.js |
| importFailText | 32336 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32350 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32365 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32441 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32465 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32471 | 2 | — | 0460-statistics-1.js |
| noteWord | 32475 | 1 | — | 0460-statistics-1.js |
| noteUses | 32477 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32491 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33204 | 9 | — | 0470-statistics-2.js |
| DISTS | 33214 | 7 | — | 0470-statistics-2.js |
| distCheck | 33223 | 7 | — | 0470-statistics-2.js |
| distPdf | 33231 | 14 | — | 0470-statistics-2.js |
| distMoments | 33266 | 7 | — | 0470-statistics-2.js |
| distRange | 33273 | 8 | — | 0470-statistics-2.js |
| distExpr | 33287 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33302 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33322 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33365 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33393 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33409 | 8 | — | 0470-statistics-2.js |
| tickNum | 33417 | 1 | — | 0470-statistics-2.js |
| binStep | 33421 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33432 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33434 | 1 | — | 0470-statistics-2.js |
| statsNow | 33440 | 1 | — | 0470-statistics-2.js |
| statsWith | 33447 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33459 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33482 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33496 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34252 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34258 | 5 | — | 0470-statistics-2.js |
| unitKind | 34276 | 1 | — | 0470-statistics-2.js |
| convUnits | 34279 | 1 | — | 0470-statistics-2.js |
| unitShort | 34281 | 1 | — | 0470-statistics-2.js |
| unitName | 34283 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34285 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34286 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34288 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34290 | 4 | — | 0470-statistics-2.js |
| plainText | 34300 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34302 | 6 | — | 0470-statistics-2.js |
| currencySign | 34309 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34316 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34322 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34324 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34327 | 1 | — | 0470-statistics-2.js |
| unitParts | 34329 | 13 | — | 0470-statistics-2.js |
| unitWords | 34343 | 1 | — | 0470-statistics-2.js |
| unitFind | 34345 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34367 | 33 | — | 0470-statistics-2.js |
| openConverter | 34402 | 5 | — | 0470-statistics-2.js |
| convertPane | 34414 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34421 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34885 | 7 | — | 0480-tools-1.js |
| toolTexts | 34897 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34910 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34919 | 4 | — | 0480-tools-1.js |
| toolMoment | 34928 | 1 | — | 0480-tools-1.js |
| toolCopy | 34929 | 1 | — | 0480-tools-1.js |
| toolKeep | 34930 | 1 | — | 0480-tools-1.js |
| toolMemo | 34932 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34933 | 1 | — | 0480-tools-1.js |
| itApi | 34934 | 8 | — | 0480-tools-1.js |
| loadCAD | 34943 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34949 | 4 | — | 0480-tools-1.js |
| cadApi | 34953 | 12 | — | 0480-tools-1.js |
| openCAD | 34965 | 4 | — | 0480-tools-1.js |
| pickCad | 34971 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34996 | 8 | — | 0480-tools-1.js |
| cadArrived | 35004 | 26 | — | 0480-tools-1.js |
| loadAR | 35031 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35034 | 4 | — | 0480-tools-1.js |
| arApi | 35040 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35047 | 3 | — | 0480-tools-1.js |
| loadTech | 35053 | 4 | — | 0480-tools-1.js |
| jsonOf | 35057 | 1 | — | 0480-tools-1.js |
| techApi | 35058 | 23 | — | 0480-tools-1.js |
| openTech | 35081 | 3 | — | 0480-tools-1.js |
| openToolLine | 35085 | 1 | — | 0480-tools-1.js |
| itKindOf | 35090 | 17 | — | 0480-tools-1.js |
| itWork | 35107 | 4 | — | 0480-tools-1.js |
| itPreview | 35112 | 8 | — | 0480-tools-1.js |
| itCommit | 35121 | 13 | — | 0480-tools-1.js |
| updateItBand | 35137 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35153 | 3 | — | 0480-tools-1.js |
| useTool | 35156 | 12 | — | 0480-tools-1.js |
| toolRow | 35168 | 5 | — | 0480-tools-1.js |
| openTools | 35174 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35244 | 2 | — | 0480-tools-1.js |
| PV | 35247 | 23 | — | 0480-tools-1.js |
| PHYS | 35272 | 146 | — | 0480-tools-1.js |
| typedSig | 35420 | 8 | — | 0480-tools-1.js |
| sigRound | 35432 | 17 | — | 0480-tools-1.js |
| unitShow | 35450 | 1 | — | 0480-tools-1.js |
| supNum | 35451 | 1 | — | 0480-tools-1.js |
| unitDim | 35454 | 8 | — | 0480-tools-1.js |
| closedExpr | 35465 | 1 | — | 0480-tools-1.js |
| physValue | 35466 | 16 | — | 0480-tools-1.js |
| physParse | 35483 | 6 | — | 0480-tools-1.js |
| physAsk | 35502 | 1 | — | 0480-tools-1.js |
| physGate | 35504 | 25 | — | 0480-tools-1.js |
| physSolve | 35529 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35581 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35778 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35779 | 1 | — | 0480-tools-1.js |
| prRng | 35782 | 5 | — | 0480-tools-1.js |
| prGcd | 35787 | 1 | — | 0480-tools-1.js |
| prQ | 35788 | 1 | — | 0480-tools-1.js |
| prQtext | 35789 | 1 | — | 0480-tools-1.js |
| prPoly | 35792 | 9 | — | 0480-tools-1.js |
| prMake | 35802 | 75 | — | 0480-tools-1.js |
| prSteps | 35878 | 1 | — | 0480-tools-1.js |
| prAsk | 35879 | 6 | — | 0480-tools-1.js |
| prAnswer | 35886 | 8 | — | 0480-tools-1.js |
| prParts | 35895 | 7 | — | 0480-tools-1.js |
| prJudge | 35903 | 23 | — | 0480-tools-1.js |
| prHint | 35927 | 11 | — | 0480-tools-1.js |
| prRedo | 35938 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35939 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35940 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35944 | 2 | — | 0480-tools-1.js |
| prIsIT | 35946 | 1 | — | 0480-tools-1.js |
| prSub | 35947 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35948 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35949 | 76 | — | 0480-tools-1.js |
| prAskIT | 36025 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36051 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36063 | 18 | — | 0480-tools-1.js |
| prHintIT | 36082 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36110 | 32 | — | 0480-tools-1.js |
| itGoName | 36258 | 6 | — | 0490-tools-2.js |
| itGo | 36264 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36269 | 23 | — | 0490-tools-2.js |
| openITIndex | 36292 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36306 | 13 | — | 0490-tools-2.js |
| prPrint | 36319 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36329 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36439 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36523 | 1 | — | 0490-tools-2.js |
| cardOf | 36532 | 1 | — | 0490-tools-2.js |
| levelName | 36533 | 1 | — | 0490-tools-2.js |
| openLearn | 36534 | 31 | — | 0490-tools-2.js |
| cardGraph | 36566 | 37 | — | 0490-tools-2.js |
| cardExample | 36607 | 18 | — | 0490-tools-2.js |
| cardSection | 36625 | 1 | — | 0490-tools-2.js |
| symLearned | 36642 | 1 | — | 0490-tools-2.js |
| symDictInto | 36643 | 25 | — | 0490-tools-2.js |
| symExample | 36672 | 7 | — | 0490-tools-2.js |
| symSlider | 36680 | 28 | — | 0490-tools-2.js |
| openSymCard | 36709 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36736 | 33 | — | 0490-tools-2.js |
| openCard | 36770 | 35 | — | 0490-tools-2.js |
| autoArgs | 36806 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36807 | 27 | — | 0490-tools-2.js |
| keyWhere | 36838 | 8 | — | 0490-tools-2.js |
| howShown | 36846 | 1 | — | 0490-tools-2.js |
| howGo | 36847 | 1 | — | 0490-tools-2.js |
| howRow | 36848 | 9 | — | 0490-tools-2.js |
| cardForLine | 36858 | 24 | — | 0490-tools-2.js |
| cardKeys | 36883 | 1 | — | 0490-tools-2.js |
| cardHow | 36888 | 7 | — | 0490-tools-2.js |
| lsE | 36896 | 1 | — | 0490-tools-2.js |
| lsS | 36897 | 1 | — | 0490-tools-2.js |
| ownText | 36899 | 1 | — | 0490-tools-2.js |
| lessonFill | 36910 | 10 | — | 0490-tools-2.js |
| prHow | 36922 | 1 | — | 0490-tools-2.js |
| unitSheet | 36925 | 10 | — | 0490-tools-2.js |
| newestLine | 36938 | 1 | — | 0490-tools-2.js |
| openToolId | 36939 | 1 | — | 0490-tools-2.js |
| open3dTry | 36941 | 7 | — | 0490-tools-2.js |
| needLine | 36948 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36949 | 36 | — | 0490-tools-2.js |
| openAppCard | 36985 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37004 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37009 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37017 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37027 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37061 | 8 | — | 0500-lists.js |
| openLists | 37069 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37093 | 2 | — | 0510-result-actions.js |
| copyActs | 37095 | 1 | — | 0510-result-actions.js |
| valueSheet | 37096 | 6 | — | 0510-result-actions.js |
| resultSheet | 37110 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37123 | 7 | — | 0510-result-actions.js |
| keepResult | 37138 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37148 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37329 | 24 | — | 0520-settings.js |
| openSettings | 37353 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37562 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37604 | 1 | — | 0520-settings.js |
| updateChips | 37605 | 12 | — | 0520-settings.js |
| fitBar | 37625 | 6 | — | 0520-settings.js |
| fitEntry | 37650 | 33 | — | 0520-settings.js |
| fieldInSight | 37685 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37695 | 10 | — | 0520-settings.js |
| precisionOther | 37706 | 6 | — | 0520-settings.js |
| cycle | 37712 | 7 | — | 0520-settings.js |
| quickNow | 37723 | 1 | — | 0520-settings.js |
| quickSheet | 37724 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37746 | 6 | — | 0520-settings.js |
| saveSettings | 37757 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37775 | 5 | — | 0530-about.js |
| shareApp | 37781 | 6 | — | 0530-about.js |
| sendFeedback | 37789 | 9 | — | 0530-about.js |
| openAbout | 37798 | 53 | — | 0530-about.js |
| loadLicenses | 37852 | 10 | — | 0530-about.js |
| openLicenses | 37862 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37891 | 1 | — | 0540-pro.js |
| proPrompt | 37897 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37934 | 5 | — | 0540-pro.js |
| openTerms | 37942 | 1 | — | 0540-pro.js |
| cautionLine | 37948 | 4 | — | 0540-pro.js |
| joinSentences | 37953 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37958 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37970 | 1 | — | 0540-pro.js |
| PRO_LINE | 37972 | 24 | — | 0540-pro.js |
| PRO_INFO | 37997 | 32 | — | 0540-pro.js |
| proFeatures | 38033 | 7 | — | 0540-pro.js |
| proIco | 38063 | 6 | — | 0540-pro.js |
| freeFeatures | 38070 | 6 | — | 0540-pro.js |
| openPro | 38076 | 7 | — | 0540-pro.js |
| proStrip | 38087 | 18 | — | 0540-pro.js |
| fillPro | 38105 | 78 | — | 0540-pro.js |
| buyPro | 38183 | 4 | — | 0540-pro.js |
| restorePro | 38187 | 5 | — | 0540-pro.js |
| proChanged | 38193 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38209 | 30 | — | 0550-export.js |
| plainNumber | 38244 | 4 | — | 0550-export.js |
| clearHistImport | 38256 | 4 | histImport | 0550-export.js |
| importHistory | 38260 | 6 | histImport | 0550-export.js |
| csvContext | 38281 | 6 | — | 0550-export.js |
| readContext | 38287 | 13 | — | 0550-export.js |
| mapSnapshot | 38300 | 1 | — | 0550-export.js |
| fitFormOk | 38305 | 1 | — | 0550-export.js |
| histArith | 38306 | 1 | — | 0550-export.js |
| histValueOk | 38307 | 1 | — | 0550-export.js |
| saysExact | 38310 | 1 | — | 0550-export.js |
| keptValueOk | 38311 | 1 | — | 0550-export.js |
| histDec | 38319 | 1 | — | 0550-export.js |
| histValueCell | 38338 | 1 | — | 0550-export.js |
| histSolFits | 38341 | 9 | — | 0550-export.js |
| histValueFits | 38353 | 21 | — | 0550-export.js |
| histToolFromFile | 38378 | 15 | — | 0550-export.js |
| exprForm | 38397 | 1 | — | 0550-export.js |
| histKeyExpr | 38398 | 1 | — | 0550-export.js |
| histFromComma | 38400 | 7 | — | 0550-export.js |
| histFromFile | 38411 | 6 | — | 0550-export.js |
| histExprFromFile | 38420 | 4 | — | 0550-export.js |
| histMinute | 38426 | 1 | — | 0550-export.js |
| histFileSame | 38439 | 23 | — | 0550-export.js |
| histAnswerKey | 38465 | 6 | — | 0550-export.js |
| histSameLine | 38474 | 2 | — | 0550-export.js |
| renumberRead | 38480 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38495 | 6 | — | 0550-export.js |
| parseHistoryFile | 38502 | 102 | — | 0550-export.js |
| histCsvKey | 38630 | 1 | — | 0550-export.js |
| readHistoryFile | 38639 | 85 | histPinned | 0550-export.js |
| historyFileText | 38728 | 1 | — | 0550-export.js |
| exportHistory | 38731 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38755 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38760 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38768 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38778 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38784 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38793 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38811 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38841 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38864 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38876 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38887 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38928 | 7 | — | 0570-back-pause.js |
| resetKeys | 38939 | 5 | — | 0570-back-pause.js |
| resetSheet | 38944 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38969 | 12 | — | 0570-back-pause.js |
| undoReady | 38983 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38987 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38989 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38992 | 7 | — | 0570-back-pause.js |
| resetAll | 38999 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39029 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39038 | 23 | — | 0570-back-pause.js |
| defsOf | 39061 | 1 | — | 0570-back-pause.js |
| namesGone | 39063 | 10 | — | 0570-back-pause.js |
| putBackLater | 39076 | 7 | — | 0570-back-pause.js |
| lostSheet | 39085 | 10 | — | 0570-back-pause.js |
| resetUndo | 39095 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39156 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39165 | 4 | — | 0570-back-pause.js |
| plainObj | 39169 | 1 | — | 0570-back-pause.js |
| keptInner | 39171 | 1 | — | 0570-back-pause.js |
| nameOk | 39173 | 1 | — | 0570-back-pause.js |
| textOk | 39174 | 1 | — | 0570-back-pause.js |
| defVarOk | 39175 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39176 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39179 | 2 | — | 0570-back-pause.js |
| backupValue | 39182 | 57 | — | 0570-back-pause.js |
| backupCheck | 39242 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39291 | 4 | — | 0570-back-pause.js |
| utf8Size | 39316 | 10 | — | 0570-back-pause.js |
| megabytes | 39326 | 1 | — | 0570-back-pause.js |
| groupedInt | 39327 | 1 | — | 0570-back-pause.js |
| backupOver | 39329 | 35 | — | 0570-back-pause.js |
| backupData | 39365 | 24 | — | 0570-back-pause.js |
| backupExport | 39389 | 31 | — | 0570-back-pause.js |
| backupSaved | 39421 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39435 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39453 | 13 | — | 0570-back-pause.js |
| backupArrived | 39467 | 7 | — | 0570-back-pause.js |
| backupSheet | 39475 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39505 | 1 | — | 0570-back-pause.js |
| defineEach | 39507 | 13 | — | 0570-back-pause.js |
| backupApply | 39520 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39571 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39572 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39605 | 3 | — | 0580-boot.js |
| activeSkin | 39608 | 1 | — | 0580-boot.js |
| skinFace | 39610 | 6 | — | 0580-boot.js |
| openSettingAt | 39617 | 8 | — | 0580-boot.js |
| openThemes | 39626 | 5 | — | 0580-boot.js |
| closeSkinTip | 39636 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39637 | 21 | skinTip | 0580-boot.js |
| tellBars | 39661 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39671 | 7 | — | 0580-boot.js |
| addKeyHint | 39679 | 4 | — | 0580-boot.js |
| syncKeyHints | 39683 | 6 | — | 0580-boot.js |
| fitKeyHints | 39691 | 13 | — | 0580-boot.js |
| applyTheme | 39705 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39736 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39761 | 18 | — | 0580-boot.js |
| chooseLanguage | 39782 | 5 | — | 0580-boot.js |
| langAutoLabel | 39788 | 5 | — | 0580-boot.js |
| langAutoNote | 39793 | 1 | — | 0580-boot.js |
| setLanguage | 39794 | 27 | — | 0580-boot.js |
| laterScript | 39850 | 23 | — | 0580-boot.js |
| holdTaps | 39875 | 18 | — | 0580-boot.js |
| readKatex | 39894 | 19 | — | 0580-boot.js |
| wordsMoved | 39917 | 7 | — | 0580-boot.js |
| afterStart | 39924 | 1 | — | 0580-boot.js |
| boot | 39925 | 38 | — | 0580-boot.js |
| startEngine | 39965 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39967 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40014 | 7 | — | 0580-boot.js |
