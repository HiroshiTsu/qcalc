# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,816、ページの関数の一番上の関数 1,830、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25006 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33326 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32321 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26441 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5934 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34251 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24750 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27896 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30083 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15048 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37124 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18458 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27111 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23835 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9894 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21141 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35409 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22828 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21913 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18681 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12429 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23627 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31914 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28337 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19245 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35100 | 146 | tools | 0480-tools-1.js |
| revShells | 17937 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18201 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5232 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15752 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12599 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2884 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11634 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28518 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9029 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28644 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32193 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13789 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39340 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5856 | 4 | 2 | commit, commitWork |
| stopping | 5856 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39405 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3693 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5856 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13110 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13789 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38023 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38645 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3693 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| rpnKeys | 2404 | 5 | 1 | buildKeypad |
| digitsSeen | 29492 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37535 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3693 | 2 | 1 | exprChanged |
| busyTimer | 5856 | 2 | 1 | commitWork |
| flashTimer | 6227 | 2 | 1 | flashRecorded |
| iRad | 16167 | 2 | 1 | computeCurveSolid |
| engineError | 37535 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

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
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 46 | — | 0080-elements-1.js |
| bindPress | 2314 | 25 | — | 0080-elements-1.js |
| openVarPop | 2342 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2354 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2360 | 1 | — | 0080-elements-1.js |
| symPage | 2364 | 23 | — | 0080-elements-1.js |
| symFields | 2388 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2405 | 36 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2447 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2470 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2471 | 12 | — | 0080-elements-1.js |
| setPage | 2483 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2496 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2509 | 9 | — | 0080-elements-1.js |
| progOn | 2529 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2530 | 4 | — | 0080-elements-1.js |
| progType | 2535 | 7 | — | 0080-elements-1.js |
| progInt | 2543 | 5 | — | 0080-elements-1.js |
| progParts | 2548 | 11 | — | 0080-elements-1.js |
| progBand | 2560 | 10 | progEl | 0080-elements-1.js |
| progSave | 2570 | 1 | — | 0080-elements-1.js |
| rpnClean | 2586 | 10 | — | 0080-elements-1.js |
| rpnItem | 2597 | 8 | — | 0080-elements-1.js |
| rpnLine | 2606 | 1 | — | 0080-elements-1.js |
| rpnFill | 2608 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2615 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2622 | 1 | — | 0080-elements-1.js |
| rpnSave | 2624 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2625 | 1 | — | 0080-elements-1.js |
| rpnKey | 2629 | 7 | — | 0080-elements-1.js |
| rpnArg | 2639 | 14 | — | 0080-elements-1.js |
| rpnWork | 2656 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2666 | 1 | — | 0080-elements-1.js |
| rpnTake | 2667 | 16 | — | 0080-elements-1.js |
| rpnOp | 2683 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2708 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2719 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2730 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2736 | 7 | — | 0080-elements-1.js |
| rpnShown | 2747 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2760 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2789 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2792 | 6 | — | 0080-elements-1.js |
| progRefresh | 2799 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2804 | 37 | — | 0080-elements-1.js |
| stepArrow | 2844 | 1 | — | 0080-elements-1.js |
| setExpr | 2876 | 5 | — | 0080-elements-1.js |
| nfOpts | 2885 | 1 | — | 0080-elements-1.js |
| tgt | 2889 | 1 | — | 0080-elements-1.js |
| boxed | 2889 | 1 | — | 0080-elements-1.js |
| targetChanged | 2892 | 1 | — | 0080-elements-1.js |
| boxSelected | 2894 | 1 | — | 0080-elements-1.js |
| stepOver | 2896 | 1 | — | 0080-elements-1.js |
| insert | 2897 | 41 | — | 0080-elements-1.js |
| naturalKey | 2943 | 17 | — | 0080-elements-1.js |
| naturalMove | 2962 | 11 | — | 0080-elements-1.js |
| mlOn | 2981 | 1 | — | 0080-elements-1.js |
| mlSetup | 2991 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3022 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3024 | 1 | — | 0080-elements-1.js |
| mlFromField | 3028 | 22 | — | 0080-elements-1.js |
| mlPlain | 3050 | 5 | — | 0080-elements-1.js |
| mlChanged | 3057 | 9 | — | 0080-elements-1.js |
| mlText | 3066 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3067 | 2 | — | 0080-elements-1.js |
| mlWords | 3070 | 5 | — | 0080-elements-1.js |
| mlInsert | 3076 | 15 | — | 0080-elements-1.js |
| mlAction | 3092 | 8 | — | 0080-elements-1.js |
| action | 3100 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3191 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3305 | 14 | — | 0080-elements-1.js |
| autosize | 3319 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3341 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3348 | 15 | — | 0080-elements-1.js |
| revealX | 3363 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3386 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3425 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3426 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3462 | 1 | — | 0086-key-modes.js |
| kmParen | 3464 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3470 | 5 | — | 0086-key-modes.js |
| kmBuild | 3475 | 12 | — | 0086-key-modes.js |
| firstModes | 3496 | 5 | — | 0086-key-modes.js |
| kmTitle | 3509 | 1 | — | 0086-key-modes.js |
| kmChoose | 3510 | 5 | — | 0086-key-modes.js |
| kmSet | 3515 | 5 | — | 0086-key-modes.js |
| kmSync | 3521 | 24 | — | 0086-key-modes.js |
| kmLeave | 3546 | 1 | — | 0086-key-modes.js |
| focusExpr | 3547 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3561 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3581 | 9 | — | 0090-elements-2.js |
| givenRead | 3597 | 61 | — | 0090-elements-2.js |
| stopped | 3659 | 1 | — | 0090-elements-2.js |
| partOnly | 3661 | 14 | — | 0090-elements-2.js |
| leftOver | 3676 | 4 | — | 0090-elements-2.js |
| normalizeField | 3683 | 7 | — | 0090-elements-2.js |
| draftNow | 3695 | 1 | — | 0090-elements-2.js |
| syncTyping | 3736 | 1 | — | 0090-elements-2.js |
| widthsNow | 3741 | 1 | — | 0090-elements-2.js |
| exprChanged | 3744 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3768 | 1 | — | 0090-elements-2.js |
| asRead | 3769 | 1 | — | 0090-elements-2.js |
| treeProblem | 3777 | 30 | — | 0090-elements-2.js |
| isOpen | 3808 | 1 | — | 0090-elements-2.js |
| updateMathView | 3812 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3845 | 9 | — | 0090-elements-2.js |
| mathMarks | 3857 | 9 | — | 0090-elements-2.js |
| naturalSource | 3872 | 8 | — | 0090-elements-2.js |
| revealAt | 3880 | 10 | — | 0090-elements-2.js |
| revealIn | 3891 | 5 | — | 0090-elements-2.js |
| inputNotes | 3942 | 72 | — | 0090-elements-2.js |
| withNotes | 4016 | 10 | — | 0090-elements-2.js |
| previewFor | 4028 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4053 | 9 | — | 0090-elements-2.js |
| previewRefs | 4065 | 9 | — | 0090-elements-2.js |
| stopPreview | 4076 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4077 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4116 | 17 | — | 0090-elements-2.js |
| resultOf | 4135 | 1 | — | 0090-elements-2.js |
| shownText | 4136 | 6 | — | 0090-elements-2.js |
| displayResult | 4142 | 7 | — | 0090-elements-2.js |
| typedAgain | 4153 | 5 | — | 0090-elements-2.js |
| copyResultText | 4158 | 5 | — | 0090-elements-2.js |
| latexOf | 4166 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4200 | 20 | — | 0090-elements-2.js |
| ungroupText | 4222 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4228 | 4 | — | 0090-elements-2.js |
| resultText | 4232 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4243 | 40 | — | 0090-elements-2.js |
| supText | 4296 | 1 | — | 0090-elements-2.js |
| topApprox | 4298 | 13 | — | 0090-elements-2.js |
| answerWords | 4314 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4322 | 1 | — | 0090-elements-2.js |
| solved | 4323 | 1 | — | 0090-elements-2.js |
| resultLines | 4332 | 7 | — | 0090-elements-2.js |
| hasUnits | 4340 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4348 | 7 | — | 0090-elements-2.js |
| numberNodes | 4358 | 41 | — | 0090-elements-2.js |
| plainInto | 4400 | 14 | — | 0090-elements-2.js |
| groupText | 4420 | 14 | — | 0090-elements-2.js |
| mathWords | 4438 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4502 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4533 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4570 | 13 | — | 0090-elements-2.js |
| showResult | 4584 | 9 | — | 0090-elements-2.js |
| nearFit | 4593 | 12 | — | 0090-elements-2.js |
| showOnly | 4605 | 20 | — | 0090-elements-2.js |
| showReply | 4625 | 1 | — | 0090-elements-2.js |
| fitLines | 4628 | 37 | — | 0090-elements-2.js |
| isMathWord | 4668 | 1 | — | 0090-elements-2.js |
| mathResult | 4671 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4886 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4887 | 6 | — | 0090-elements-2.js |
| argName | 4973 | 8 | — | 0090-elements-2.js |
| argNames | 4981 | 1 | — | 0090-elements-2.js |
| kindText | 4982 | 7 | — | 0090-elements-2.js |
| lineMessage | 4992 | 1 | — | 0090-elements-2.js |
| localMessage | 4993 | 1 | — | 0090-elements-2.js |
| engineMessage | 4994 | 16 | — | 0090-elements-2.js |
| sayable | 5018 | 1 | — | 0090-elements-2.js |
| POLE | 5019 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5020 | 1 | — | 0090-elements-2.js |
| typedCall | 5022 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5026 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5037 | 1 | — | 0100-giac-1.js |
| casKind | 5041 | 4 | — | 0100-giac-1.js |
| lateReply | 5045 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5047 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5060 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5061 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5071 | 7 | — | 0100-giac-1.js |
| casHint | 5079 | 13 | — | 0100-giac-1.js |
| casLoad | 5095 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5099 | 9 | — | 0100-giac-1.js |
| casFailText | 5110 | 1 | — | 0100-giac-1.js |
| casPlain | 5117 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5118 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5123 | 6 | — | 0100-giac-1.js |
| casChecks | 5132 | 1 | — | 0100-giac-1.js |
| casSame | 5133 | 1 | — | 0100-giac-1.js |
| casClose | 5133 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5134 | 1 | — | 0100-giac-1.js |
| casCheck | 5134 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5141 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5171 | 21 | — | 0100-giac-1.js |
| casAngled | 5197 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5203 | 16 | — | 0100-giac-1.js |
| casSigned | 5222 | 9 | — | 0100-giac-1.js |
| casTry | 5232 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5380 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5403 | 65 | — | 0100-giac-1.js |
| whyNone | 5469 | 6 | — | 0100-giac-1.js |
| topArgs | 5476 | 10 | — | 0100-giac-1.js |
| orderNote | 5488 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5491 | 1 | — | 0100-giac-1.js |
| engineForm | 5492 | 1 | — | 0100-giac-1.js |
| exactAgain | 5503 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5514 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5552 | 15 | — | 0100-giac-1.js |
| quantityName | 5567 | 1 | — | 0100-giac-1.js |
| dimText | 5569 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5581 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5591 | 11 | — | 0100-giac-1.js |
| targetOf | 5603 | 19 | — | 0100-giac-1.js |
| dimSum | 5623 | 1 | — | 0100-giac-1.js |
| powersOf | 5624 | 1 | — | 0100-giac-1.js |
| sourceOf | 5626 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5645 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5646 | 1 | — | 0100-giac-1.js |
| otherKind | 5647 | 1 | — | 0100-giac-1.js |
| nearKind | 5650 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5708 | 25 | — | 0100-giac-1.js |
| showPreview | 5741 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5751 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5752 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5753 | 39 | — | 0100-giac-1.js |
| inchHint | 5795 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5809 | 1 | — | 0100-giac-1.js |
| symbolNote | 5812 | 21 | — | 0100-giac-1.js |
| inNote | 5834 | 4 | — | 0100-giac-1.js |
| inchNote | 5838 | 10 | — | 0100-giac-1.js |
| cutMessage | 5849 | 6 | — | 0100-giac-1.js |
| STARTING | 5856 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5871 | 1 | — | 0100-giac-1.js |
| fieldStep | 5872 | 1 | — | 0100-giac-1.js |
| later | 5873 | 1 | — | 0100-giac-1.js |
| waits | 5874 | 1 | — | 0100-giac-1.js |
| commit | 5895 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5914 | 5 | — | 0100-giac-1.js |
| unanswered | 5921 | 7 | — | 0100-giac-1.js |
| exactCame | 5931 | 3 | — | 0100-giac-1.js |
| commitWork | 5934 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6219 | 1 | — | 0100-giac-1.js |
| keptStale | 6220 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6224 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6228 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6239 | 11 | — | 0100-giac-1.js |
| keepLine | 6250 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6291 | 20 | — | 0100-giac-1.js |
| releaseKept | 6313 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6346 | 1 | — | 0100-giac-1.js |
| keptCut | 6353 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6404 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6429 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6462 | 16 | — | 0100-giac-1.js |
| definitionKept | 6480 | 23 | — | 0100-giac-1.js |
| definitionMade | 6503 | 11 | — | 0100-giac-1.js |
| setInput | 6514 | 13 | — | 0100-giac-1.js |
| hasAns | 6533 | 1 | — | 0110-giac-2.js |
| ansResolved | 6534 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6555 | 7 | — | 0110-giac-2.js |
| announce | 6587 | 7 | — | 0110-giac-2.js |
| formBoxes | 6620 | 1 | — | 0110-giac-2.js |
| cfRow | 6622 | 1 | — | 0110-giac-2.js |
| cfCol | 6623 | 1 | — | 0110-giac-2.js |
| cfOp | 6624 | 1 | — | 0110-giac-2.js |
| cfBig | 6625 | 1 | — | 0110-giac-2.js |
| cfT | 6626 | 1 | — | 0110-giac-2.js |
| cfLbl | 6627 | 1 | — | 0110-giac-2.js |
| textWidth | 6727 | 1 | — | 0110-giac-2.js |
| cfTeX | 6729 | 1 | — | 0110-giac-2.js |
| renderTeX | 6730 | 4 | — | 0110-giac-2.js |
| scanBox | 6738 | 11 | — | 0110-giac-2.js |
| boxText | 6750 | 5 | — | 0110-giac-2.js |
| asUnknown | 6758 | 5 | — | 0110-giac-2.js |
| formUnknown | 6766 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6768 | 9 | — | 0110-giac-2.js |
| formVar | 6778 | 5 | — | 0110-giac-2.js |
| formValue | 6783 | 10 | — | 0110-giac-2.js |
| eqNames | 6794 | 4 | — | 0110-giac-2.js |
| countEq | 6798 | 1 | — | 0110-giac-2.js |
| formProblems | 6800 | 36 | — | 0110-giac-2.js |
| formMissing | 6837 | 9 | — | 0110-giac-2.js |
| openForm | 6847 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6970 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7032 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7056 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7106 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7110 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7145 | 7 | — | 0110-giac-2.js |
| showCellPos | 7152 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7157 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7186 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7196 | 1 | — | 0110-giac-2.js |
| buildEquations | 7197 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7231 | 2 | — | 0110-giac-2.js |
| removeEquation | 7233 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7244 | 6 | — | 0110-giac-2.js |
| eqSide | 7251 | 5 | — | 0110-giac-2.js |
| solveExpr | 7256 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7270 | 4 | — | 0110-giac-2.js |
| closeForm | 7274 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7286 | 4 | — | 0110-giac-2.js |
| focusBox | 7293 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7302 | 11 | — | 0110-giac-2.js |
| formEnter | 7316 | 17 | — | 0110-giac-2.js |
| formChanged | 7333 | 68 | — | 0110-giac-2.js |
| revealResult | 7405 | 14 | — | 0110-giac-2.js |
| formInsert | 7420 | 16 | — | 0110-giac-2.js |
| formCalculate | 7436 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7469 | 8 | — | 0110-giac-2.js |
| formRestore | 7477 | 8 | — | 0110-giac-2.js |
| formRemember | 7486 | 19 | — | 0110-giac-2.js |
| keepDraft | 7508 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7513 | 5 | — | 0110-giac-2.js |
| formStep | 7519 | 14 | — | 0110-giac-2.js |
| formClear | 7533 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7544 | 23 | — | 0110-giac-2.js |
| matrixCells | 7568 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7578 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7591 | 8 | — | 0110-giac-2.js |
| tableIn | 7608 | 18 | — | 0110-giac-2.js |
| splitRow | 7626 | 1 | — | 0110-giac-2.js |
| pasteValue | 7642 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7650 | 10 | — | 0110-giac-2.js |
| pastedValues | 7661 | 7 | — | 0110-giac-2.js |
| pastedCells | 7669 | 8 | — | 0110-giac-2.js |
| pasteText | 7679 | 6 | — | 0110-giac-2.js |
| clipApi | 7688 | 1 | — | 0110-giac-2.js |
| clipShow | 7691 | 4 | — | 0110-giac-2.js |
| clipLook | 7695 | 8 | — | 0110-giac-2.js |
| clipPaste | 7703 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7716 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7785 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7794 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7823 | 27 | — | 0110-giac-2.js |
| parseBlock | 7851 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7865 | 21 | — | 0110-giac-2.js |
| formPaste | 7886 | 28 | — | 0110-giac-2.js |
| splitTop | 7916 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7927 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7970 | 9 | — | 0110-giac-2.js |
| hasX | 7985 | 1 | — | 0110-giac-2.js |
| r6 | 7986 | 1 | — | 0110-giac-2.js |
| eqVars | 7987 | 4 | — | 0110-giac-2.js |
| formGraphable | 7991 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8011 | 12 | — | 0110-giac-2.js |
| around | 8023 | 1 | — | 0110-giac-2.js |
| pairText | 8025 | 1 | — | 0110-giac-2.js |
| formGraph | 8026 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8110 | 11 | — | 0120-giac-3.js |
| plotSystem | 8122 | 15 | — | 0120-giac-3.js |
| matrixRows | 8148 | 15 | — | 0120-giac-3.js |
| graphRoute | 8163 | 39 | — | 0120-giac-3.js |
| graphOf | 8202 | 23 | — | 0120-giac-3.js |
| graphLabel | 8226 | 2 | — | 0120-giac-3.js |
| plottable | 8233 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8242 | 1 | — | 0120-giac-3.js |
| beforeClose | 8244 | 4 | — | 0120-giac-3.js |
| selectBox | 8250 | 17 | — | 0120-giac-3.js |
| firstPart | 8269 | 1 | — | 0120-giac-3.js |
| referenceParts | 8283 | 1 | — | 0120-giac-3.js |
| referenceText | 8284 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8285 | 1 | — | 0120-giac-3.js |
| lineRefs | 8287 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8288 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8315 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8337 | 1 | — | 0120-giac-3.js |
| asValue | 8340 | 1 | — | 0120-giac-3.js |
| refsPut | 8342 | 23 | — | 0120-giac-3.js |
| putAns | 8371 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8382 | 1 | — | 0120-giac-3.js |
| isOwnName | 8393 | 1 | — | 0120-giac-3.js |
| ansApart | 8394 | 1 | — | 0120-giac-3.js |
| ansFixed | 8395 | 12 | — | 0120-giac-3.js |
| ansNot | 8407 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8421 | 1 | — | 0120-giac-3.js |
| hasConstant | 8454 | 4 | — | 0120-giac-3.js |
| rowValue | 8459 | 9 | — | 0120-giac-3.js |
| wrapValue | 8473 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8476 | 7 | — | 0120-giac-3.js |
| roundHowText | 8484 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8490 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8496 | 1 | — | 0120-giac-3.js |
| sureZeros | 8501 | 6 | — | 0120-giac-3.js |
| endsOf | 8508 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8512 | 1 | — | 0120-giac-3.js |
| farFrom | 8514 | 8 | — | 0120-giac-3.js |
| halfUlp | 8523 | 1 | — | 0120-giac-3.js |
| keptValue | 8531 | 11 | — | 0120-giac-3.js |
| applyUnc | 8544 | 1 | — | 0120-giac-3.js |
| settlePM | 8549 | 1 | — | 0120-giac-3.js |
| settleUnc | 8554 | 24 | — | 0120-giac-3.js |
| pmRight | 8595 | 1 | — | 0120-giac-3.js |
| lossKind | 8596 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8611 | 1 | — | 0120-giac-3.js |
| lossFound | 8615 | 18 | — | 0120-giac-3.js |
| settleLoss | 8635 | 35 | — | 0120-giac-3.js |
| lossPreview | 8672 | 6 | — | 0120-giac-3.js |
| decParts | 8680 | 1 | — | 0120-giac-3.js |
| sigDigits | 8682 | 1 | — | 0120-giac-3.js |
| roundSig | 8684 | 1 | — | 0120-giac-3.js |
| decAgree | 8686 | 1 | — | 0120-giac-3.js |
| curPrecision | 8688 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8692 | 1 | — | 0120-giac-3.js |
| ansBack | 8708 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8725 | 1 | — | 0120-giac-3.js |
| bigGet | 8731 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8734 | 1 | — | 0120-giac-3.js |
| bigTried | 8735 | 1 | — | 0120-giac-3.js |
| hpGet | 8736 | 1 | — | 0120-giac-3.js |
| selUnc | 8740 | 5 | — | 0120-giac-3.js |
| lineUsable | 8746 | 1 | — | 0120-giac-3.js |
| refApprox | 8748 | 7 | — | 0120-giac-3.js |
| refineRefs | 8759 | 36 | — | 0120-giac-3.js |
| askExact | 8805 | 8 | — | 0120-giac-3.js |
| askValue | 8813 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8829 | 23 | — | 0120-giac-3.js |
| knowSure | 8854 | 26 | — | 0120-giac-3.js |
| sureRefs | 8881 | 6 | — | 0120-giac-3.js |
| lineAgain | 8892 | 1 | — | 0120-giac-3.js |
| ungrouped | 8893 | 1 | — | 0120-giac-3.js |
| bigExact | 8894 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8935 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8947 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8953 | 4 | — | 0120-giac-3.js |
| insertResult | 8958 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8996 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9005 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9007 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9013 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9014 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9022 | 1 | — | 0120-giac-3.js |
| renderHistory | 9030 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9069 | 6 | — | 0120-giac-3.js |
| drawOlder | 9075 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9092 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9096 | 12 | — | 0120-giac-3.js |
| historyItem | 9109 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9173 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9199 | 16 | — | 0120-giac-3.js |
| oneItems | 9222 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9223 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9224 | 11 | — | 0120-giac-3.js |
| oneLines | 9235 | 14 | — | 0120-giac-3.js |
| edgeFade | 9251 | 6 | — | 0120-giac-3.js |
| fadeSel | 9261 | 1 | — | 0120-giac-3.js |
| fadesIn | 9262 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9275 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9288 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9322 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9344 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9345 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9353 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9388 | 1 | — | 0120-giac-3.js |
| historyMenu | 9389 | 93 | — | 0120-giac-3.js |
| functionOfX | 9484 | 8 | — | 0120-giac-3.js |
| outerParens | 9493 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9508 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9567 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9577 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9589 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9604 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9609 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9622 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9624 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9637 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9640 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9661 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9667 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9668 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9675 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9705 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9706 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9710 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9728 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9846 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9894 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10083 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10145 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10180 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10201 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11315 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11329 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11339 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11361 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11373 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11383 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11445 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11485 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11618 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11655 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11662 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11663 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11675 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11676 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11677 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11678 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11684 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11713 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11725 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11732 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11748 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11802 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11843 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11852 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11861 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11870 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11880 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11896 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11904 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11910 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11926 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11930 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11942 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11943 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11945 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11948 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11954 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 11970 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11971 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11973 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11980 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12001 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12012 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12023 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12046 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12056 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12066 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12073 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12081 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12082 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12131 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12135 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12147 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12201 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12213 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12231 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12232 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12233 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12233 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12233 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12237 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12248 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12249 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12255 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12272 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12279 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12290 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12298 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12326 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12328 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12342 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12357 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12390 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12404 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12411 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12412 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12424 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12429 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12591 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12601 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12619 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12628 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12649 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12655 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12676 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12682 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12692 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12707 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12740 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12745 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12784 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12812 | 4 | — | 0150-a-line-of-the.js |
| layers | 12816 | 17 | — | 0150-a-line-of-the.js |
| panel | 12835 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12880 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12955 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12986 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13003 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13054 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13084 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13111 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13116 | 14 | — | 0160-examples.js |
| runStarter | 13130 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13140 | 1 | — | 0160-examples.js |
| useExample | 13282 | 4 | — | 0160-examples.js |
| openExamples | 13286 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13322 | 8 | — | 0170-catalogs.js |
| readCatalog | 13337 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13403 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13411 | 7 | — | 0170-catalogs.js |
| catName | 13459 | 1 | — | 0170-catalogs.js |
| openCatalog | 13629 | 67 | — | 0170-catalogs.js |
| localName | 13701 | 8 | — | 0170-catalogs.js |
| catalogRow | 13709 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13749 | 6 | — | 0170-catalogs.js |
| argSep | 13757 | 1 | — | 0170-catalogs.js |
| syntaxText | 13758 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13769 | 4 | — | 0170-catalogs.js |
| useItem | 13773 | 5 | — | 0170-catalogs.js |
| unitText | 13816 | 5 | — | 0170-catalogs.js |
| loadSugData | 13821 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13828 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13856 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13872 | 15 | — | 0170-catalogs.js |
| unitsIn | 13889 | 14 | — | 0170-catalogs.js |
| unitNote | 13903 | 1 | — | 0170-catalogs.js |
| conversionChips | 13943 | 13 | — | 0170-catalogs.js |
| nameChips | 13958 | 40 | — | 0170-catalogs.js |
| unitCategory | 13999 | 4 | — | 0170-catalogs.js |
| showSuggest | 14003 | 11 | — | 0170-catalogs.js |
| applySuggest | 14015 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14041 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14083 | 62 | — | 0170-catalogs.js |
| argContext | 14151 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14169 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14206 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14238 | 1 | — | 0180-plot.js |
| topParts | 14240 | 12 | — | 0180-plot.js |
| topEquals | 14253 | 9 | — | 0180-plot.js |
| polarText | 14263 | 1 | — | 0180-plot.js |
| lineItems | 14265 | 28 | — | 0180-plot.js |
| equal2dKey | 14297 | 1 | — | 0180-plot.js |
| equal2dFor | 14298 | 9 | — | 0180-plot.js |
| plotItems | 14307 | 7 | — | 0180-plot.js |
| itemDefines | 14317 | 1 | — | 0180-plot.js |
| boxKind | 14332 | 1 | — | 0180-plot.js |
| tRange | 14334 | 1 | — | 0180-plot.js |
| sampleCurve | 14336 | 28 | — | 0180-plot.js |
| marchCells | 14366 | 48 | — | 0180-plot.js |
| gridAxis | 14414 | 1 | — | 0180-plot.js |
| computeImplicit | 14416 | 50 | — | 0180-plot.js |
| implicitWindow | 14467 | 8 | — | 0180-plot.js |
| shownExpr | 14478 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14490 | 1 | — | 0190-sliders.js |
| fkLetters | 14493 | 4 | — | 0190-sliders.js |
| sliderLetters | 14497 | 10 | — | 0190-sliders.js |
| withSliders | 14508 | 4 | — | 0190-sliders.js |
| sliderOf | 14515 | 9 | — | 0190-sliders.js |
| sliderSet | 14524 | 5 | — | 0190-sliders.js |
| sliderValues | 14529 | 5 | — | 0190-sliders.js |
| sliderShown | 14534 | 1 | — | 0190-sliders.js |
| sliderBox | 14537 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14665 | 22 | — | 0190-sliders.js |
| sliderGif | 14689 | 39 | — | 0190-sliders.js |
| frameWithBand | 14729 | 12 | — | 0190-sliders.js |
| closedCurve | 14743 | 6 | — | 0190-sliders.js |
| selfCrossings | 14755 | 35 | — | 0190-sliders.js |
| crossesItself | 14790 | 40 | — | 0190-sliders.js |
| polarCover | 14839 | 42 | — | 0190-sliders.js |
| overlapShare | 14881 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14921 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14952 | 1 | — | 0190-sliders.js |
| curveValue | 14953 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14974 | 23 | — | 0190-sliders.js |
| computeCurves | 14997 | 12 | — | 0190-sliders.js |
| curvesBox | 15010 | 8 | — | 0190-sliders.js |
| drawCurves | 15018 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15038 | 10 | — | 0190-sliders.js |
| openPlot | 15048 | 213 | — | 0190-sliders.js |
| openPlotWith | 15269 | 30 | — | 0190-sliders.js |
| askEngine | 15304 | 4 | — | 0190-sliders.js |
| askNumber | 15313 | 4 | — | 0190-sliders.js |
| askText | 15319 | 1 | — | 0190-sliders.js |
| withoutC | 15323 | 8 | — | 0190-sliders.js |
| applyPending | 15332 | 45 | — | 0190-sliders.js |
| compute | 15377 | 98 | — | 0190-sliders.js |
| autoView | 15475 | 50 | — | 0190-sliders.js |
| ctlRoom | 15526 | 4 | — | 0190-sliders.js |
| withoutRoom | 15531 | 5 | — | 0190-sliders.js |
| gifRoom | 15537 | 5 | — | 0190-sliders.js |
| niceStep | 15542 | 6 | — | 0190-sliders.js |
| fmt | 15549 | 7 | — | 0190-sliders.js |
| gridValues | 15558 | 8 | — | 0190-sliders.js |
| viewOk | 15567 | 4 | — | 0190-sliders.js |
| draw | 15571 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15682 | 27 | — | 0190-sliders.js |
| shortValue | 15711 | 10 | — | 0190-sliders.js |
| zoom | 15721 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15752 | 134 | — | 0190-sliders.js |
| showPoint | 15886 | 22 | — | 0190-sliders.js |
| setItems | 15909 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15941 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15989 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15990 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15995 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16014 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16018 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16019 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16034 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16063 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16077 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16102 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16170 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16171 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16177 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16189 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16203 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16209 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16218 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16244 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16262 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16286 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16298 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16307 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16310 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16312 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16320 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16340 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16363 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16373 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16387 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16415 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16421 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16445 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16465 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16488 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16494 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16502 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16524 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16555 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16561 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16571 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16603 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16623 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16625 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16635 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16653 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16661 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16670 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16700 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16712 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16725 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16727 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16732 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16738 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16739 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16741 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16742 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16749 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16759 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16767 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16819 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16840 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16845 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16853 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16868 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16900 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16969 | 65 | — | 0230-area.js |
| syncAreaBox | 17035 | 8 | — | 0230-area.js |
| setAreaOpen | 17045 | 11 | — | 0230-area.js |
| revToggled | 17058 | 11 | — | 0230-area.js |
| revFailed | 17077 | 6 | — | 0230-area.js |
| revLit | 17083 | 1 | — | 0230-area.js |
| revTo3d | 17084 | 25 | — | 0230-area.js |
| revHint | 17111 | 13 | — | 0230-area.js |
| revReady | 17126 | 7 | — | 0230-area.js |
| buildShapes | 17137 | 27 | — | 0230-area.js |
| buildShapes2d | 17164 | 1 | — | 0230-area.js |
| drawShape2d | 17167 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17179 | 23 | — | 0230-area.js |
| areaG | 17202 | 1 | — | 0230-area.js |
| areaTyped | 17206 | 1 | — | 0230-area.js |
| areaPairChanged | 17207 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17279 | 16 | — | 0230-area.js |
| findCrossings | 17299 | 52 | — | 0230-area.js |
| crossingsOver | 17354 | 12 | — | 0230-area.js |
| short | 17367 | 1 | — | 0230-area.js |
| splitRoots | 17369 | 8 | — | 0230-area.js |
| computeArea | 17380 | 12 | — | 0230-area.js |
| areaNotDrawn | 17393 | 10 | — | 0230-area.js |
| areaKey | 17404 | 4 | — | 0230-area.js |
| showAreaMode | 17408 | 7 | — | 0230-area.js |
| setAreaMode | 17415 | 11 | — | 0230-area.js |
| revealArea | 17427 | 9 | — | 0230-area.js |
| computeAreaOnly | 17437 | 95 | — | 0230-area.js |
| seriesY | 17534 | 11 | — | 0230-area.js |
| drawArea | 17545 | 88 | — | 0230-area.js |
| fmtK | 17634 | 5 | — | 0230-area.js |
| revState | 17640 | 4 | — | 0230-area.js |
| revUndoable | 17644 | 12 | — | 0230-area.js |
| revRestore | 17656 | 7 | — | 0230-area.js |
| revOpen | 17664 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17683 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17684 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17686 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17691 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17703 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17706 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17719 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17734 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17783 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17790 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17797 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17808 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17831 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17852 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17866 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17876 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17880 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17935 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17937 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18083 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18110 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18201 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18347 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18379 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18392 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18408 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18409 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18411 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18423 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18436 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18443 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18447 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18458 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18664 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18681 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18847 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18865 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18868 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18892 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18912 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18919 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18944 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18957 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19023 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19136 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19171 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19184 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19214 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19236 | 1 | — | 0260-volume.js |
| shapeTo3d | 19238 | 7 | — | 0260-volume.js |
| buildVolume3d | 19245 | 146 | — | 0260-volume.js |
| volumeAuto | 19393 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19405 | 7 | — | 0260-volume.js |
| drawSphere | 19414 | 26 | — | 0260-volume.js |
| clearVolume | 19441 | 8 | — | 0260-volume.js |
| setVolumeShade | 19451 | 15 | — | 0260-volume.js |
| solidNow | 19474 | 7 | — | 0260-volume.js |
| showSolidValues | 19481 | 17 | — | 0260-volume.js |
| solidRefresh | 19499 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19504 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19511 | 30 | — | 0260-volume.js |
| volumeSetup | 19542 | 10 | — | 0260-volume.js |
| realRegion | 19562 | 10 | — | 0260-volume.js |
| findRealRegion | 19572 | 58 | — | 0260-volume.js |
| signChanges | 19631 | 9 | — | 0260-volume.js |
| polar | 19640 | 1 | — | 0260-volume.js |
| regionExpr | 19643 | 6 | — | 0260-volume.js |
| regionNumeric | 19651 | 10 | — | 0260-volume.js |
| regionDigits | 19662 | 1 | — | 0260-volume.js |
| regionExact | 19668 | 1 | — | 0260-volume.js |
| regionIntegral | 19671 | 8 | — | 0260-volume.js |
| aboutValue | 19680 | 1 | — | 0260-volume.js |
| computeVolume | 19683 | 32 | — | 0260-volume.js |
| encOffer | 19718 | 9 | — | 0260-volume.js |
| computeSurface | 19729 | 71 | — | 0260-volume.js |
| encD | 19823 | 1 | — | 0260-volume.js |
| encGrid | 19825 | 5 | — | 0260-volume.js |
| encParts | 19831 | 22 | — | 0260-volume.js |
| encEdge | 19855 | 14 | — | 0260-volume.js |
| nearSimples | 19870 | 12 | — | 0260-volume.js |
| nearSimple | 19882 | 1 | — | 0260-volume.js |
| shiftSq | 19884 | 1 | — | 0260-volume.js |
| encValues | 19886 | 1 | — | 0260-volume.js |
| encRound | 19888 | 39 | — | 0260-volume.js |
| encRect | 19929 | 33 | — | 0260-volume.js |
| encSum | 19964 | 28 | — | 0260-volume.js |
| encNumeric | 19994 | 6 | — | 0260-volume.js |
| encText | 20001 | 12 | — | 0260-volume.js |
| encExpr | 20015 | 13 | — | 0260-volume.js |
| encIntegral | 20030 | 20 | — | 0260-volume.js |
| encRegion | 20053 | 34 | — | 0260-volume.js |
| computeEnclosed | 20088 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20178 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20179 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20192 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20204 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20225 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20227 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20327 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20400 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20417 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20417 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20419 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20427 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20442 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20450 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20456 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20491 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20501 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20513 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20597 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20603 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20612 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20691 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20693 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20702 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20727 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20758 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20824 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20844 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20857 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20868 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20869 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20875 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20935 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20936 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20937 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20975 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20989 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20990 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20996 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21020 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21029 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21064 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21071 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21074 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21081 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21099 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21106 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21134 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21140 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21141 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21331 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21344 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21394 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21402 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21418 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21452 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21470 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21471 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21478 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21484 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21496 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21501 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21516 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21535 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21556 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21606 | 10 | — | 0290-3d-plot-1.js |
| labText | 21617 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21620 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21621 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21632 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21647 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21652 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21671 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21686 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21715 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21717 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21719 | 1 | — | 0290-3d-plot-1.js |
| digits | 21721 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21731 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21735 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21742 | 29 | — | 0290-3d-plot-1.js |
| digText | 21772 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21781 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21783 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21785 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21789 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21801 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21881 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21890 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21906 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21913 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22086 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22113 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22142 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22163 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22175 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22188 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22201 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22259 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22262 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22291 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22369 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22400 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22441 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22486 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22493 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22499 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22508 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22513 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22519 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22520 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22521 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22525 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22526 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22527 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22535 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22587 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22611 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22668 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22698 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22731 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22755 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22762 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22821 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22828 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23039 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23058 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23101 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23104 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23105 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23107 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23111 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23117 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23232 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23281 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23301 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23436 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23449 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23506 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23627 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23792 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23835 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24036 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24057 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24059 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24070 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24089 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24120 | 1 | — | 0310-3d-plot-3.js |
| pp | 24122 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24125 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24132 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24142 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24149 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24187 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24227 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24235 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24242 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24272 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24274 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24281 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24298 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24312 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24387 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24502 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24572 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24601 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24654 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24679 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24738 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24750 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25002 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25006 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25793 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25806 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25827 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25858 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26078 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26079 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26081 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26091 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26095 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26103 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26104 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26110 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26121 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26122 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26135 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26168 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26182 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26202 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26225 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26249 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26269 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26286 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26291 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26297 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26311 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26312 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26337 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26363 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26377 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26401 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26414 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26441 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26985 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26991 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26995 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26996 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26997 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27003 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27022 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27080 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27084 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27090 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27098 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27111 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27316 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27373 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27376 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27379 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27380 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27381 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27407 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27414 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27426 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27435 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27455 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27478 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27484 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27488 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27507 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27545 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27589 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27623 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27625 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27626 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27632 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27634 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27646 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27659 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27671 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27682 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27701 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27714 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27736 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27743 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27755 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27760 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27805 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27833 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27848 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27896 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28144 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28169 | 14 | — | 0380-user-definitions.js |
| noteNames | 28184 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28203 | 8 | — | 0380-user-definitions.js |
| noArgument | 28212 | 1 | — | 0380-user-definitions.js |
| savedForm | 28214 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28219 | 30 | — | 0380-user-definitions.js |
| renameDef | 28253 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28264 | 5 | — | 0380-user-definitions.js |
| defsNow | 28314 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28320 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28336 | 1 | — | 0380-user-definitions.js |
| openDefs | 28337 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28492 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28500 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28519 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28547 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28558 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28559 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28571 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28578 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28587 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28591 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28637 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28645 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28666 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28678 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28691 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28704 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28705 | 28 | — | 0400-history-search-selection.js |
| selKey | 28738 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28739 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28763 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28788 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28796 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28825 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28832 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28846 | 15 | — | 0400-history-search-selection.js |
| selMore | 28861 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28934 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28939 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28951 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28952 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28968 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28977 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29014 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29028 | 7 | — | 0410-memory-keys.js |
| showMemory | 29035 | 12 | — | 0410-memory-keys.js |
| memOp | 29053 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29073 | 1 | — | 0410-memory-keys.js |
| memRecall | 29082 | 3 | — | 0410-memory-keys.js |
| memAdd | 29087 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29159 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29177 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29192 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29209 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29214 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29231 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29241 | 5 | — | 0420-what-is-new.js |
| CARDS | 29248 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29257 | 5 | — | 0420-what-is-new.js |
| closeNews | 29264 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29265 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29309 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29332 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29333 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29336 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29349 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29377 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29383 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29396 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29405 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29455 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29457 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29473 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29483 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29493 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29501 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29503 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29524 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29546 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29564 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29573 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29590 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29593 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29599 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29608 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29618 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29629 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29654 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29658 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29665 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29686 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29687 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29701 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29707 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29713 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29728 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29832 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29839 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29867 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29873 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29882 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29889 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29896 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29902 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29907 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29912 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29913 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29914 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29923 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29928 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29939 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29946 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29970 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29973 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29987 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29988 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29997 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30028 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30038 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30043 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30046 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30049 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30053 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30064 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30083 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30308 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30325 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30327 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30335 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30339 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30346 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30355 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30362 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30369 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30392 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30393 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30397 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30409 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30423 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30485 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30518 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30605 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30622 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30627 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30633 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30671 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30673 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30675 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30678 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30685 | 1 | — | 0440-everyday-calculations.js |
| grown | 30688 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30690 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30770 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30772 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30812 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30819 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30822 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30835 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30835 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30837 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30838 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30841 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30843 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30856 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30860 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30861 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30865 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30924 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30936 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30946 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31044 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31118 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31169 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31246 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31290 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31300 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31362 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31369 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31371 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31392 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31393 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31395 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31398 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31399 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31445 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31460 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31464 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31470 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31476 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31523 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31539 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31541 | 5 | — | 0460-statistics-1.js |
| statNum | 31547 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31562 | 5 | — | 0460-statistics-1.js |
| statVal | 31571 | 4 | — | 0460-statistics-1.js |
| statPlain | 31583 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31594 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31606 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31618 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31631 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31638 | 4 | — | 0460-statistics-1.js |
| statMedian | 31648 | 1 | — | 0460-statistics-1.js |
| statSum | 31652 | 5 | — | 0460-statistics-1.js |
| statDevs | 31659 | 4 | — | 0460-statistics-1.js |
| statOne | 31664 | 17 | — | 0460-statistics-1.js |
| allSame | 31684 | 1 | — | 0460-statistics-1.js |
| statLine | 31687 | 17 | — | 0460-statistics-1.js |
| statR2 | 31707 | 9 | — | 0460-statistics-1.js |
| statModels | 31717 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31842 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31856 | 1 | — | 0460-statistics-1.js |
| notePut | 31857 | 1 | — | 0460-statistics-1.js |
| noteSum | 31858 | 1 | — | 0460-statistics-1.js |
| cellPut | 31861 | 1 | — | 0460-statistics-1.js |
| cellSum | 31862 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31863 | 21 | — | 0460-statistics-1.js |
| slipKey | 31912 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31914 | 155 | — | 0460-statistics-1.js |
| importDecode | 32086 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32104 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32125 | 7 | — | 0460-statistics-1.js |
| importParse | 32133 | 33 | — | 0460-statistics-1.js |
| importFailText | 32166 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32180 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32195 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32271 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32295 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32301 | 2 | — | 0460-statistics-1.js |
| noteWord | 32305 | 1 | — | 0460-statistics-1.js |
| noteUses | 32307 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32321 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33034 | 9 | — | 0470-statistics-2.js |
| DISTS | 33044 | 7 | — | 0470-statistics-2.js |
| distCheck | 33053 | 7 | — | 0470-statistics-2.js |
| distPdf | 33061 | 14 | — | 0470-statistics-2.js |
| distMoments | 33096 | 7 | — | 0470-statistics-2.js |
| distRange | 33103 | 8 | — | 0470-statistics-2.js |
| distExpr | 33117 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33132 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33152 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33195 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33223 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33239 | 8 | — | 0470-statistics-2.js |
| tickNum | 33247 | 1 | — | 0470-statistics-2.js |
| binStep | 33251 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33262 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33264 | 1 | — | 0470-statistics-2.js |
| statsNow | 33270 | 1 | — | 0470-statistics-2.js |
| statsWith | 33277 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33289 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33312 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33326 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34082 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34088 | 5 | — | 0470-statistics-2.js |
| unitKind | 34106 | 1 | — | 0470-statistics-2.js |
| convUnits | 34109 | 1 | — | 0470-statistics-2.js |
| unitShort | 34111 | 1 | — | 0470-statistics-2.js |
| unitName | 34113 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34115 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34116 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34118 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34120 | 4 | — | 0470-statistics-2.js |
| plainText | 34130 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34132 | 6 | — | 0470-statistics-2.js |
| currencySign | 34139 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34146 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34152 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34154 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34157 | 1 | — | 0470-statistics-2.js |
| unitParts | 34159 | 13 | — | 0470-statistics-2.js |
| unitWords | 34173 | 1 | — | 0470-statistics-2.js |
| unitFind | 34175 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34197 | 33 | — | 0470-statistics-2.js |
| openConverter | 34232 | 5 | — | 0470-statistics-2.js |
| convertPane | 34244 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34251 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34715 | 7 | — | 0480-tools-1.js |
| toolTexts | 34727 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34740 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34749 | 4 | — | 0480-tools-1.js |
| toolMoment | 34758 | 1 | — | 0480-tools-1.js |
| toolCopy | 34759 | 1 | — | 0480-tools-1.js |
| toolKeep | 34760 | 1 | — | 0480-tools-1.js |
| toolMemo | 34762 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34763 | 1 | — | 0480-tools-1.js |
| itApi | 34764 | 8 | — | 0480-tools-1.js |
| loadCAD | 34773 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34779 | 4 | — | 0480-tools-1.js |
| cadApi | 34783 | 12 | — | 0480-tools-1.js |
| openCAD | 34795 | 4 | — | 0480-tools-1.js |
| pickCad | 34801 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34826 | 8 | — | 0480-tools-1.js |
| cadArrived | 34834 | 26 | — | 0480-tools-1.js |
| loadAR | 34861 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34864 | 4 | — | 0480-tools-1.js |
| arApi | 34870 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34877 | 3 | — | 0480-tools-1.js |
| loadTech | 34883 | 4 | — | 0480-tools-1.js |
| jsonOf | 34887 | 1 | — | 0480-tools-1.js |
| techApi | 34888 | 23 | — | 0480-tools-1.js |
| openTech | 34911 | 3 | — | 0480-tools-1.js |
| openToolLine | 34915 | 1 | — | 0480-tools-1.js |
| itKindOf | 34920 | 17 | — | 0480-tools-1.js |
| itWork | 34937 | 4 | — | 0480-tools-1.js |
| itPreview | 34942 | 8 | — | 0480-tools-1.js |
| itCommit | 34951 | 13 | — | 0480-tools-1.js |
| updateItBand | 34967 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34983 | 3 | — | 0480-tools-1.js |
| useTool | 34986 | 12 | — | 0480-tools-1.js |
| toolRow | 34998 | 5 | — | 0480-tools-1.js |
| openTools | 35004 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35072 | 2 | — | 0480-tools-1.js |
| PV | 35075 | 23 | — | 0480-tools-1.js |
| PHYS | 35100 | 146 | — | 0480-tools-1.js |
| typedSig | 35248 | 8 | — | 0480-tools-1.js |
| sigRound | 35260 | 17 | — | 0480-tools-1.js |
| unitShow | 35278 | 1 | — | 0480-tools-1.js |
| supNum | 35279 | 1 | — | 0480-tools-1.js |
| unitDim | 35282 | 8 | — | 0480-tools-1.js |
| closedExpr | 35293 | 1 | — | 0480-tools-1.js |
| physValue | 35294 | 16 | — | 0480-tools-1.js |
| physParse | 35311 | 6 | — | 0480-tools-1.js |
| physAsk | 35330 | 1 | — | 0480-tools-1.js |
| physGate | 35332 | 25 | — | 0480-tools-1.js |
| physSolve | 35357 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35409 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35606 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35607 | 1 | — | 0480-tools-1.js |
| prRng | 35610 | 5 | — | 0480-tools-1.js |
| prGcd | 35615 | 1 | — | 0480-tools-1.js |
| prQ | 35616 | 1 | — | 0480-tools-1.js |
| prQtext | 35617 | 1 | — | 0480-tools-1.js |
| prPoly | 35620 | 9 | — | 0480-tools-1.js |
| prMake | 35630 | 75 | — | 0480-tools-1.js |
| prSteps | 35706 | 1 | — | 0480-tools-1.js |
| prAsk | 35707 | 6 | — | 0480-tools-1.js |
| prAnswer | 35714 | 8 | — | 0480-tools-1.js |
| prParts | 35723 | 7 | — | 0480-tools-1.js |
| prJudge | 35731 | 23 | — | 0480-tools-1.js |
| prHint | 35755 | 11 | — | 0480-tools-1.js |
| prRedo | 35766 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35767 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35768 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35772 | 2 | — | 0480-tools-1.js |
| prIsIT | 35774 | 1 | — | 0480-tools-1.js |
| prSub | 35775 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35776 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35777 | 76 | — | 0480-tools-1.js |
| prAskIT | 35853 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35879 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35891 | 18 | — | 0480-tools-1.js |
| prHintIT | 35910 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35938 | 32 | — | 0480-tools-1.js |
| itGoName | 36086 | 6 | — | 0490-tools-2.js |
| itGo | 36092 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36097 | 23 | — | 0490-tools-2.js |
| openITIndex | 36120 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36134 | 13 | — | 0490-tools-2.js |
| prPrint | 36147 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36157 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36267 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36351 | 1 | — | 0490-tools-2.js |
| cardOf | 36360 | 1 | — | 0490-tools-2.js |
| levelName | 36361 | 1 | — | 0490-tools-2.js |
| openLearn | 36362 | 31 | — | 0490-tools-2.js |
| cardGraph | 36394 | 37 | — | 0490-tools-2.js |
| cardExample | 36435 | 18 | — | 0490-tools-2.js |
| cardSection | 36453 | 1 | — | 0490-tools-2.js |
| symLearned | 36470 | 1 | — | 0490-tools-2.js |
| symDictInto | 36471 | 25 | — | 0490-tools-2.js |
| symExample | 36500 | 7 | — | 0490-tools-2.js |
| symSlider | 36508 | 28 | — | 0490-tools-2.js |
| openSymCard | 36537 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36564 | 33 | — | 0490-tools-2.js |
| openCard | 36598 | 35 | — | 0490-tools-2.js |
| autoArgs | 36634 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36635 | 27 | — | 0490-tools-2.js |
| keyWhere | 36666 | 8 | — | 0490-tools-2.js |
| howShown | 36674 | 1 | — | 0490-tools-2.js |
| howGo | 36675 | 1 | — | 0490-tools-2.js |
| howRow | 36676 | 9 | — | 0490-tools-2.js |
| cardForLine | 36686 | 24 | — | 0490-tools-2.js |
| cardKeys | 36711 | 1 | — | 0490-tools-2.js |
| cardHow | 36716 | 7 | — | 0490-tools-2.js |
| lsE | 36724 | 1 | — | 0490-tools-2.js |
| lsS | 36725 | 1 | — | 0490-tools-2.js |
| ownText | 36727 | 1 | — | 0490-tools-2.js |
| lessonFill | 36738 | 10 | — | 0490-tools-2.js |
| prHow | 36750 | 1 | — | 0490-tools-2.js |
| unitSheet | 36753 | 10 | — | 0490-tools-2.js |
| newestLine | 36766 | 1 | — | 0490-tools-2.js |
| openToolId | 36767 | 1 | — | 0490-tools-2.js |
| open3dTry | 36769 | 7 | — | 0490-tools-2.js |
| needLine | 36776 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36777 | 36 | — | 0490-tools-2.js |
| openAppCard | 36813 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36832 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36837 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36845 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36857 | 8 | — | 0500-lists.js |
| openLists | 36865 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36889 | 2 | — | 0510-result-actions.js |
| copyActs | 36891 | 1 | — | 0510-result-actions.js |
| valueSheet | 36892 | 6 | — | 0510-result-actions.js |
| resultSheet | 36906 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36919 | 7 | — | 0510-result-actions.js |
| keepResult | 36934 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36944 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37124 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37332 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37374 | 1 | — | 0520-settings.js |
| updateChips | 37375 | 12 | — | 0520-settings.js |
| fitBar | 37395 | 6 | — | 0520-settings.js |
| fitEntry | 37420 | 33 | — | 0520-settings.js |
| fieldInSight | 37455 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37465 | 10 | — | 0520-settings.js |
| precisionOther | 37476 | 6 | — | 0520-settings.js |
| cycle | 37482 | 7 | — | 0520-settings.js |
| quickNow | 37493 | 1 | — | 0520-settings.js |
| quickSheet | 37494 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37516 | 6 | — | 0520-settings.js |
| saveSettings | 37527 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37545 | 5 | — | 0530-about.js |
| shareApp | 37551 | 6 | — | 0530-about.js |
| sendFeedback | 37559 | 9 | — | 0530-about.js |
| openAbout | 37568 | 53 | — | 0530-about.js |
| loadLicenses | 37622 | 10 | — | 0530-about.js |
| openLicenses | 37632 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37661 | 1 | — | 0540-pro.js |
| proPrompt | 37667 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37704 | 5 | — | 0540-pro.js |
| openTerms | 37712 | 1 | — | 0540-pro.js |
| cautionLine | 37718 | 4 | — | 0540-pro.js |
| joinSentences | 37723 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37728 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37740 | 1 | — | 0540-pro.js |
| PRO_LINE | 37742 | 24 | — | 0540-pro.js |
| PRO_INFO | 37767 | 32 | — | 0540-pro.js |
| proFeatures | 37803 | 7 | — | 0540-pro.js |
| proIco | 37833 | 6 | — | 0540-pro.js |
| freeFeatures | 37840 | 6 | — | 0540-pro.js |
| openPro | 37846 | 7 | — | 0540-pro.js |
| proStrip | 37857 | 18 | — | 0540-pro.js |
| fillPro | 37875 | 78 | — | 0540-pro.js |
| buyPro | 37953 | 4 | — | 0540-pro.js |
| restorePro | 37957 | 5 | — | 0540-pro.js |
| proChanged | 37963 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37979 | 30 | — | 0550-export.js |
| plainNumber | 38014 | 4 | — | 0550-export.js |
| clearHistImport | 38026 | 4 | histImport | 0550-export.js |
| importHistory | 38030 | 6 | histImport | 0550-export.js |
| csvContext | 38051 | 6 | — | 0550-export.js |
| readContext | 38057 | 13 | — | 0550-export.js |
| mapSnapshot | 38070 | 1 | — | 0550-export.js |
| fitFormOk | 38075 | 1 | — | 0550-export.js |
| histArith | 38076 | 1 | — | 0550-export.js |
| histValueOk | 38077 | 1 | — | 0550-export.js |
| saysExact | 38080 | 1 | — | 0550-export.js |
| keptValueOk | 38081 | 1 | — | 0550-export.js |
| histDec | 38089 | 1 | — | 0550-export.js |
| histStale | 38100 | 1 | — | 0550-export.js |
| histOwn | 38102 | 1 | — | 0550-export.js |
| histKindCell | 38103 | 1 | — | 0550-export.js |
| histValueCell | 38111 | 1 | — | 0550-export.js |
| histSolFits | 38114 | 9 | — | 0550-export.js |
| histValueFits | 38126 | 21 | — | 0550-export.js |
| histToolFromFile | 38151 | 15 | — | 0550-export.js |
| exprForm | 38170 | 1 | — | 0550-export.js |
| histKeyExpr | 38171 | 1 | — | 0550-export.js |
| histFromComma | 38173 | 7 | — | 0550-export.js |
| histFromFile | 38184 | 6 | — | 0550-export.js |
| histExprFromFile | 38193 | 4 | — | 0550-export.js |
| histMinute | 38199 | 1 | — | 0550-export.js |
| histFileSame | 38212 | 23 | — | 0550-export.js |
| histAnswerKey | 38238 | 6 | — | 0550-export.js |
| histSameLine | 38247 | 2 | — | 0550-export.js |
| renumberRead | 38253 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38268 | 6 | — | 0550-export.js |
| parseHistoryFile | 38275 | 100 | — | 0550-export.js |
| histCsvKey | 38400 | 1 | — | 0550-export.js |
| readHistoryFile | 38409 | 85 | histPinned | 0550-export.js |
| historyFileText | 38498 | 1 | — | 0550-export.js |
| exportHistory | 38501 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38525 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38530 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38538 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38548 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38554 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38563 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38581 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38611 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38634 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38646 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38657 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38698 | 7 | — | 0570-back-pause.js |
| resetKeys | 38709 | 5 | — | 0570-back-pause.js |
| resetSheet | 38714 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38739 | 12 | — | 0570-back-pause.js |
| undoReady | 38753 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38757 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38759 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38762 | 7 | — | 0570-back-pause.js |
| resetAll | 38769 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38799 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38808 | 23 | — | 0570-back-pause.js |
| defsOf | 38831 | 1 | — | 0570-back-pause.js |
| namesGone | 38833 | 10 | — | 0570-back-pause.js |
| putBackLater | 38846 | 7 | — | 0570-back-pause.js |
| lostSheet | 38855 | 10 | — | 0570-back-pause.js |
| resetUndo | 38865 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38926 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38935 | 4 | — | 0570-back-pause.js |
| plainObj | 38939 | 1 | — | 0570-back-pause.js |
| keptInner | 38941 | 1 | — | 0570-back-pause.js |
| nameOk | 38943 | 1 | — | 0570-back-pause.js |
| textOk | 38944 | 1 | — | 0570-back-pause.js |
| defVarOk | 38945 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38946 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38949 | 2 | — | 0570-back-pause.js |
| backupValue | 38952 | 57 | — | 0570-back-pause.js |
| backupCheck | 39012 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39061 | 4 | — | 0570-back-pause.js |
| utf8Size | 39086 | 10 | — | 0570-back-pause.js |
| megabytes | 39096 | 1 | — | 0570-back-pause.js |
| groupedInt | 39097 | 1 | — | 0570-back-pause.js |
| backupOver | 39099 | 35 | — | 0570-back-pause.js |
| backupData | 39135 | 24 | — | 0570-back-pause.js |
| backupExport | 39159 | 31 | — | 0570-back-pause.js |
| backupSaved | 39191 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39205 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39223 | 13 | — | 0570-back-pause.js |
| backupArrived | 39237 | 7 | — | 0570-back-pause.js |
| backupSheet | 39245 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39275 | 1 | — | 0570-back-pause.js |
| defineEach | 39277 | 13 | — | 0570-back-pause.js |
| backupApply | 39290 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39341 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39342 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39375 | 3 | — | 0580-boot.js |
| activeSkin | 39378 | 1 | — | 0580-boot.js |
| skinFace | 39380 | 6 | — | 0580-boot.js |
| openSettingAt | 39387 | 8 | — | 0580-boot.js |
| openThemes | 39396 | 5 | — | 0580-boot.js |
| closeSkinTip | 39406 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39407 | 21 | skinTip | 0580-boot.js |
| tellBars | 39431 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39441 | 7 | — | 0580-boot.js |
| addKeyHint | 39449 | 4 | — | 0580-boot.js |
| syncKeyHints | 39453 | 6 | — | 0580-boot.js |
| fitKeyHints | 39461 | 13 | — | 0580-boot.js |
| applyTheme | 39475 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39506 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39531 | 18 | — | 0580-boot.js |
| chooseLanguage | 39552 | 5 | — | 0580-boot.js |
| langAutoLabel | 39558 | 5 | — | 0580-boot.js |
| langAutoNote | 39563 | 1 | — | 0580-boot.js |
| setLanguage | 39564 | 27 | — | 0580-boot.js |
| laterScript | 39620 | 23 | — | 0580-boot.js |
| holdTaps | 39645 | 18 | — | 0580-boot.js |
| readKatex | 39664 | 19 | — | 0580-boot.js |
| wordsMoved | 39687 | 7 | — | 0580-boot.js |
| afterStart | 39694 | 1 | — | 0580-boot.js |
| boot | 39695 | 37 | — | 0580-boot.js |
| startEngine | 39734 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39736 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39783 | 7 | — | 0580-boot.js |
