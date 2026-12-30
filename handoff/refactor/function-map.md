# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,907、ページの関数の一番上の関数 1,835、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25031 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33383 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32378 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26466 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5932 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34308 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24775 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27921 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30125 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15055 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37215 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18481 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27136 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23860 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9900 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21164 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35468 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22853 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21936 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18704 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12436 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23652 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31971 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28362 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19268 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35159 | 146 | tools | 0480-tools-1.js |
| revShells | 17960 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18224 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5230 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15775 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12606 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2884 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11641 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28543 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9027 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28682 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32250 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13796 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39431 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5854 | 4 | 2 | commit, commitWork |
| stopping | 5854 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39496 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3687 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5854 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13117 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13796 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38114 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38736 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3687 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| rpnKeys | 2404 | 5 | 1 | buildKeypad |
| digitsSeen | 29534 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37626 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3687 | 2 | 1 | exprChanged |
| busyTimer | 5854 | 2 | 1 | commitWork |
| flashTimer | 6225 | 2 | 1 | flashRecorded |
| iRad | 16190 | 2 | 1 | computeCurveSolid |
| engineError | 37626 | 2 | 1 | tryEngine |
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
| insert | 2897 | 38 | — | 0080-elements-1.js |
| naturalKey | 2940 | 17 | — | 0080-elements-1.js |
| naturalMove | 2959 | 11 | — | 0080-elements-1.js |
| mlOn | 2978 | 1 | — | 0080-elements-1.js |
| mlSetup | 2988 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3019 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3021 | 1 | — | 0080-elements-1.js |
| mlFromField | 3025 | 22 | — | 0080-elements-1.js |
| mlPlain | 3047 | 5 | — | 0080-elements-1.js |
| mlChanged | 3054 | 9 | — | 0080-elements-1.js |
| mlText | 3063 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3064 | 2 | — | 0080-elements-1.js |
| mlWords | 3067 | 5 | — | 0080-elements-1.js |
| mlInsert | 3073 | 15 | — | 0080-elements-1.js |
| mlAction | 3089 | 8 | — | 0080-elements-1.js |
| action | 3097 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3185 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3299 | 14 | — | 0080-elements-1.js |
| autosize | 3313 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3335 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3342 | 15 | — | 0080-elements-1.js |
| revealX | 3357 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3380 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3419 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3420 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3456 | 1 | — | 0086-key-modes.js |
| kmParen | 3458 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3464 | 5 | — | 0086-key-modes.js |
| kmBuild | 3469 | 12 | — | 0086-key-modes.js |
| firstModes | 3490 | 5 | — | 0086-key-modes.js |
| kmTitle | 3503 | 1 | — | 0086-key-modes.js |
| kmChoose | 3504 | 5 | — | 0086-key-modes.js |
| kmSet | 3509 | 5 | — | 0086-key-modes.js |
| kmSync | 3515 | 24 | — | 0086-key-modes.js |
| kmLeave | 3540 | 1 | — | 0086-key-modes.js |
| focusExpr | 3541 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3555 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3575 | 9 | — | 0090-elements-2.js |
| givenRead | 3591 | 61 | — | 0090-elements-2.js |
| stopped | 3653 | 1 | — | 0090-elements-2.js |
| partOnly | 3655 | 14 | — | 0090-elements-2.js |
| leftOver | 3670 | 4 | — | 0090-elements-2.js |
| normalizeField | 3677 | 7 | — | 0090-elements-2.js |
| draftNow | 3689 | 1 | — | 0090-elements-2.js |
| syncTyping | 3730 | 1 | — | 0090-elements-2.js |
| widthsNow | 3735 | 1 | — | 0090-elements-2.js |
| exprChanged | 3738 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3762 | 1 | — | 0090-elements-2.js |
| asRead | 3763 | 1 | — | 0090-elements-2.js |
| treeProblem | 3771 | 30 | — | 0090-elements-2.js |
| isOpen | 3802 | 1 | — | 0090-elements-2.js |
| updateMathView | 3806 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3839 | 9 | — | 0090-elements-2.js |
| mathMarks | 3851 | 9 | — | 0090-elements-2.js |
| naturalSource | 3866 | 8 | — | 0090-elements-2.js |
| revealAt | 3874 | 10 | — | 0090-elements-2.js |
| revealIn | 3885 | 5 | — | 0090-elements-2.js |
| inputNotes | 3936 | 72 | — | 0090-elements-2.js |
| withNotes | 4010 | 10 | — | 0090-elements-2.js |
| previewFor | 4022 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4047 | 9 | — | 0090-elements-2.js |
| previewRefs | 4059 | 9 | — | 0090-elements-2.js |
| stopPreview | 4070 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4071 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4110 | 17 | — | 0090-elements-2.js |
| resultOf | 4129 | 1 | — | 0090-elements-2.js |
| shownText | 4130 | 6 | — | 0090-elements-2.js |
| displayResult | 4136 | 7 | — | 0090-elements-2.js |
| typedAgain | 4147 | 5 | — | 0090-elements-2.js |
| copyResultText | 4152 | 5 | — | 0090-elements-2.js |
| latexOf | 4160 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4194 | 20 | — | 0090-elements-2.js |
| ungroupText | 4216 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4222 | 4 | — | 0090-elements-2.js |
| resultText | 4226 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4237 | 40 | — | 0090-elements-2.js |
| supText | 4290 | 1 | — | 0090-elements-2.js |
| topApprox | 4292 | 13 | — | 0090-elements-2.js |
| answerWords | 4308 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4316 | 1 | — | 0090-elements-2.js |
| solved | 4317 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4320 | 1 | — | 0090-elements-2.js |
| resultLines | 4330 | 7 | — | 0090-elements-2.js |
| hasUnits | 4338 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4346 | 7 | — | 0090-elements-2.js |
| numberNodes | 4356 | 41 | — | 0090-elements-2.js |
| plainInto | 4398 | 14 | — | 0090-elements-2.js |
| groupText | 4418 | 14 | — | 0090-elements-2.js |
| mathWords | 4436 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4500 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4531 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4568 | 13 | — | 0090-elements-2.js |
| showResult | 4582 | 9 | — | 0090-elements-2.js |
| nearFit | 4591 | 12 | — | 0090-elements-2.js |
| showOnly | 4603 | 20 | — | 0090-elements-2.js |
| showReply | 4623 | 1 | — | 0090-elements-2.js |
| fitLines | 4626 | 37 | — | 0090-elements-2.js |
| isMathWord | 4666 | 1 | — | 0090-elements-2.js |
| mathResult | 4669 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4884 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4885 | 6 | — | 0090-elements-2.js |
| argName | 4971 | 8 | — | 0090-elements-2.js |
| argNames | 4979 | 1 | — | 0090-elements-2.js |
| kindText | 4980 | 7 | — | 0090-elements-2.js |
| lineMessage | 4990 | 1 | — | 0090-elements-2.js |
| localMessage | 4991 | 1 | — | 0090-elements-2.js |
| engineMessage | 4992 | 16 | — | 0090-elements-2.js |
| sayable | 5016 | 1 | — | 0090-elements-2.js |
| POLE | 5017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5018 | 1 | — | 0090-elements-2.js |
| typedCall | 5020 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5024 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5035 | 1 | — | 0100-giac-1.js |
| casKind | 5039 | 4 | — | 0100-giac-1.js |
| lateReply | 5043 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5045 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5058 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5059 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5069 | 7 | — | 0100-giac-1.js |
| casHint | 5077 | 13 | — | 0100-giac-1.js |
| casLoad | 5093 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5097 | 9 | — | 0100-giac-1.js |
| casFailText | 5108 | 1 | — | 0100-giac-1.js |
| casPlain | 5115 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5116 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5121 | 6 | — | 0100-giac-1.js |
| casChecks | 5130 | 1 | — | 0100-giac-1.js |
| casSame | 5131 | 1 | — | 0100-giac-1.js |
| casClose | 5131 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5132 | 1 | — | 0100-giac-1.js |
| casCheck | 5132 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5139 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5169 | 21 | — | 0100-giac-1.js |
| casAngled | 5195 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5201 | 16 | — | 0100-giac-1.js |
| casSigned | 5220 | 9 | — | 0100-giac-1.js |
| casTry | 5230 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5378 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5401 | 65 | — | 0100-giac-1.js |
| whyNone | 5467 | 6 | — | 0100-giac-1.js |
| topArgs | 5474 | 10 | — | 0100-giac-1.js |
| orderNote | 5486 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5489 | 1 | — | 0100-giac-1.js |
| engineForm | 5490 | 1 | — | 0100-giac-1.js |
| exactAgain | 5501 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5512 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5550 | 15 | — | 0100-giac-1.js |
| quantityName | 5565 | 1 | — | 0100-giac-1.js |
| dimText | 5567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5579 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5589 | 11 | — | 0100-giac-1.js |
| targetOf | 5601 | 19 | — | 0100-giac-1.js |
| dimSum | 5621 | 1 | — | 0100-giac-1.js |
| powersOf | 5622 | 1 | — | 0100-giac-1.js |
| sourceOf | 5624 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5643 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5644 | 1 | — | 0100-giac-1.js |
| otherKind | 5645 | 1 | — | 0100-giac-1.js |
| nearKind | 5648 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5706 | 25 | — | 0100-giac-1.js |
| showPreview | 5739 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5749 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5750 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5751 | 39 | — | 0100-giac-1.js |
| inchHint | 5793 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5807 | 1 | — | 0100-giac-1.js |
| symbolNote | 5810 | 21 | — | 0100-giac-1.js |
| inNote | 5832 | 4 | — | 0100-giac-1.js |
| inchNote | 5836 | 10 | — | 0100-giac-1.js |
| cutMessage | 5847 | 6 | — | 0100-giac-1.js |
| STARTING | 5854 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5869 | 1 | — | 0100-giac-1.js |
| fieldStep | 5870 | 1 | — | 0100-giac-1.js |
| later | 5871 | 1 | — | 0100-giac-1.js |
| waits | 5872 | 1 | — | 0100-giac-1.js |
| commit | 5893 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5912 | 5 | — | 0100-giac-1.js |
| unanswered | 5919 | 7 | — | 0100-giac-1.js |
| exactCame | 5929 | 3 | — | 0100-giac-1.js |
| commitWork | 5932 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6217 | 1 | — | 0100-giac-1.js |
| keptStale | 6218 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6222 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6226 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6237 | 11 | — | 0100-giac-1.js |
| keepLine | 6248 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6289 | 20 | — | 0100-giac-1.js |
| releaseKept | 6311 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6344 | 1 | — | 0100-giac-1.js |
| keptCut | 6351 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6402 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6427 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6460 | 16 | — | 0100-giac-1.js |
| definitionKept | 6478 | 23 | — | 0100-giac-1.js |
| definitionMade | 6501 | 11 | — | 0100-giac-1.js |
| setInput | 6512 | 13 | — | 0100-giac-1.js |
| hasAns | 6531 | 1 | — | 0110-giac-2.js |
| ansResolved | 6532 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6553 | 7 | — | 0110-giac-2.js |
| announce | 6585 | 7 | — | 0110-giac-2.js |
| formBoxes | 6618 | 1 | — | 0110-giac-2.js |
| cfRow | 6620 | 1 | — | 0110-giac-2.js |
| cfCol | 6621 | 1 | — | 0110-giac-2.js |
| cfOp | 6622 | 1 | — | 0110-giac-2.js |
| cfBig | 6623 | 1 | — | 0110-giac-2.js |
| cfT | 6624 | 1 | — | 0110-giac-2.js |
| cfLbl | 6625 | 1 | — | 0110-giac-2.js |
| textWidth | 6725 | 1 | — | 0110-giac-2.js |
| cfTeX | 6727 | 1 | — | 0110-giac-2.js |
| renderTeX | 6728 | 4 | — | 0110-giac-2.js |
| scanBox | 6736 | 11 | — | 0110-giac-2.js |
| boxText | 6748 | 5 | — | 0110-giac-2.js |
| asUnknown | 6756 | 5 | — | 0110-giac-2.js |
| formUnknown | 6764 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6766 | 9 | — | 0110-giac-2.js |
| formVar | 6776 | 5 | — | 0110-giac-2.js |
| formValue | 6781 | 10 | — | 0110-giac-2.js |
| eqNames | 6792 | 4 | — | 0110-giac-2.js |
| countEq | 6796 | 1 | — | 0110-giac-2.js |
| formProblems | 6798 | 36 | — | 0110-giac-2.js |
| formMissing | 6835 | 9 | — | 0110-giac-2.js |
| openForm | 6845 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6968 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7030 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7054 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7104 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7108 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7143 | 7 | — | 0110-giac-2.js |
| showCellPos | 7150 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7155 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7184 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7194 | 1 | — | 0110-giac-2.js |
| buildEquations | 7195 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7229 | 2 | — | 0110-giac-2.js |
| removeEquation | 7231 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7242 | 6 | — | 0110-giac-2.js |
| eqSide | 7249 | 5 | — | 0110-giac-2.js |
| solveExpr | 7254 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7268 | 4 | — | 0110-giac-2.js |
| closeForm | 7272 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7284 | 4 | — | 0110-giac-2.js |
| focusBox | 7291 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7300 | 11 | — | 0110-giac-2.js |
| formEnter | 7314 | 17 | — | 0110-giac-2.js |
| formChanged | 7331 | 68 | — | 0110-giac-2.js |
| revealResult | 7403 | 14 | — | 0110-giac-2.js |
| formInsert | 7418 | 16 | — | 0110-giac-2.js |
| formCalculate | 7434 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7467 | 8 | — | 0110-giac-2.js |
| formRestore | 7475 | 8 | — | 0110-giac-2.js |
| formRemember | 7484 | 19 | — | 0110-giac-2.js |
| keepDraft | 7506 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7511 | 5 | — | 0110-giac-2.js |
| formStep | 7517 | 14 | — | 0110-giac-2.js |
| formClear | 7531 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7542 | 23 | — | 0110-giac-2.js |
| matrixCells | 7566 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7576 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7589 | 8 | — | 0110-giac-2.js |
| tableIn | 7606 | 18 | — | 0110-giac-2.js |
| splitRow | 7624 | 1 | — | 0110-giac-2.js |
| pasteValue | 7640 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7648 | 10 | — | 0110-giac-2.js |
| pastedValues | 7659 | 7 | — | 0110-giac-2.js |
| pastedCells | 7667 | 8 | — | 0110-giac-2.js |
| pasteText | 7677 | 6 | — | 0110-giac-2.js |
| clipApi | 7686 | 1 | — | 0110-giac-2.js |
| clipShow | 7689 | 4 | — | 0110-giac-2.js |
| clipLook | 7693 | 8 | — | 0110-giac-2.js |
| clipPaste | 7701 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7714 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7783 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7792 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7821 | 27 | — | 0110-giac-2.js |
| parseBlock | 7849 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7863 | 21 | — | 0110-giac-2.js |
| formPaste | 7884 | 28 | — | 0110-giac-2.js |
| splitTop | 7914 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7925 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7968 | 9 | — | 0110-giac-2.js |
| hasX | 7983 | 1 | — | 0110-giac-2.js |
| r6 | 7984 | 1 | — | 0110-giac-2.js |
| eqVars | 7985 | 4 | — | 0110-giac-2.js |
| formGraphable | 7989 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8009 | 12 | — | 0110-giac-2.js |
| around | 8021 | 1 | — | 0110-giac-2.js |
| pairText | 8023 | 1 | — | 0110-giac-2.js |
| formGraph | 8024 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8108 | 11 | — | 0120-giac-3.js |
| plotSystem | 8120 | 15 | — | 0120-giac-3.js |
| matrixRows | 8146 | 15 | — | 0120-giac-3.js |
| graphRoute | 8161 | 39 | — | 0120-giac-3.js |
| graphOf | 8200 | 23 | — | 0120-giac-3.js |
| graphLabel | 8224 | 2 | — | 0120-giac-3.js |
| plottable | 8231 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8240 | 1 | — | 0120-giac-3.js |
| beforeClose | 8242 | 4 | — | 0120-giac-3.js |
| selectBox | 8248 | 17 | — | 0120-giac-3.js |
| firstPart | 8267 | 1 | — | 0120-giac-3.js |
| referenceParts | 8281 | 1 | — | 0120-giac-3.js |
| referenceText | 8282 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8283 | 1 | — | 0120-giac-3.js |
| lineRefs | 8285 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8286 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8313 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8335 | 1 | — | 0120-giac-3.js |
| asValue | 8338 | 1 | — | 0120-giac-3.js |
| refsPut | 8340 | 23 | — | 0120-giac-3.js |
| putAns | 8369 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8380 | 1 | — | 0120-giac-3.js |
| isOwnName | 8391 | 1 | — | 0120-giac-3.js |
| ansApart | 8392 | 1 | — | 0120-giac-3.js |
| ansFixed | 8393 | 12 | — | 0120-giac-3.js |
| ansNot | 8405 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8419 | 1 | — | 0120-giac-3.js |
| hasConstant | 8452 | 4 | — | 0120-giac-3.js |
| rowValue | 8457 | 9 | — | 0120-giac-3.js |
| wrapValue | 8471 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8474 | 7 | — | 0120-giac-3.js |
| roundHowText | 8482 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8488 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8494 | 1 | — | 0120-giac-3.js |
| sureZeros | 8499 | 6 | — | 0120-giac-3.js |
| endsOf | 8506 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8510 | 1 | — | 0120-giac-3.js |
| farFrom | 8512 | 8 | — | 0120-giac-3.js |
| halfUlp | 8521 | 1 | — | 0120-giac-3.js |
| keptValue | 8529 | 11 | — | 0120-giac-3.js |
| applyUnc | 8542 | 1 | — | 0120-giac-3.js |
| settlePM | 8547 | 1 | — | 0120-giac-3.js |
| settleUnc | 8552 | 24 | — | 0120-giac-3.js |
| pmRight | 8593 | 1 | — | 0120-giac-3.js |
| lossKind | 8594 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8609 | 1 | — | 0120-giac-3.js |
| lossFound | 8613 | 18 | — | 0120-giac-3.js |
| settleLoss | 8633 | 35 | — | 0120-giac-3.js |
| lossPreview | 8670 | 6 | — | 0120-giac-3.js |
| decParts | 8678 | 1 | — | 0120-giac-3.js |
| sigDigits | 8680 | 1 | — | 0120-giac-3.js |
| roundSig | 8682 | 1 | — | 0120-giac-3.js |
| decAgree | 8684 | 1 | — | 0120-giac-3.js |
| curPrecision | 8686 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8690 | 1 | — | 0120-giac-3.js |
| ansBack | 8706 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8723 | 1 | — | 0120-giac-3.js |
| bigGet | 8729 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8732 | 1 | — | 0120-giac-3.js |
| bigTried | 8733 | 1 | — | 0120-giac-3.js |
| hpGet | 8734 | 1 | — | 0120-giac-3.js |
| selUnc | 8738 | 5 | — | 0120-giac-3.js |
| lineUsable | 8744 | 1 | — | 0120-giac-3.js |
| refApprox | 8746 | 7 | — | 0120-giac-3.js |
| refineRefs | 8757 | 36 | — | 0120-giac-3.js |
| askExact | 8803 | 8 | — | 0120-giac-3.js |
| askValue | 8811 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8827 | 23 | — | 0120-giac-3.js |
| knowSure | 8852 | 26 | — | 0120-giac-3.js |
| sureRefs | 8879 | 6 | — | 0120-giac-3.js |
| lineAgain | 8890 | 1 | — | 0120-giac-3.js |
| ungrouped | 8891 | 1 | — | 0120-giac-3.js |
| bigExact | 8892 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8933 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8945 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8951 | 4 | — | 0120-giac-3.js |
| insertResult | 8956 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8994 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9003 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9005 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9011 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9012 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9020 | 1 | — | 0120-giac-3.js |
| renderHistory | 9028 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9067 | 6 | — | 0120-giac-3.js |
| drawOlder | 9073 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9090 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9094 | 12 | — | 0120-giac-3.js |
| seenExpr | 9107 | 1 | — | 0120-giac-3.js |
| historyItem | 9109 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9174 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9200 | 16 | — | 0120-giac-3.js |
| oneItems | 9223 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9224 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9225 | 11 | — | 0120-giac-3.js |
| oneLines | 9236 | 19 | — | 0120-giac-3.js |
| edgeFade | 9257 | 6 | — | 0120-giac-3.js |
| fadeSel | 9267 | 1 | — | 0120-giac-3.js |
| fadesIn | 9268 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9281 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9294 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9328 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9350 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9351 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9359 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9394 | 1 | — | 0120-giac-3.js |
| historyMenu | 9395 | 93 | — | 0120-giac-3.js |
| functionOfX | 9490 | 8 | — | 0120-giac-3.js |
| outerParens | 9499 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9514 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9573 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9583 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9595 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9610 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9615 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9628 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9630 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9643 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9646 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9667 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9674 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9681 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9711 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9712 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9716 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9734 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9852 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9900 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10089 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10152 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10187 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10208 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11322 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11336 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11346 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11368 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11380 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11390 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11452 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11492 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11625 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11662 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11669 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11670 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11682 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11683 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11684 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11685 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11691 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11720 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11732 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11739 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11755 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11809 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11850 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11859 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11868 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11877 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11887 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11903 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11911 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11917 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11933 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11937 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11949 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11950 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11952 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11955 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11961 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 11977 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11978 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11980 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11987 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12008 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12019 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12030 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12053 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12063 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12073 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12080 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12088 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12089 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12138 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12142 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12154 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12208 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12220 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12238 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12239 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12240 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12240 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12240 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12244 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12255 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12256 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12262 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12279 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12286 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12297 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12305 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12333 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12335 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12349 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12364 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12397 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12411 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12418 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12419 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12431 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12436 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12598 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12608 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12626 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12635 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12656 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12662 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12683 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12689 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12699 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12714 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12747 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12752 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12791 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12819 | 4 | — | 0150-a-line-of-the.js |
| layers | 12823 | 17 | — | 0150-a-line-of-the.js |
| panel | 12842 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12887 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12962 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12993 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13010 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13061 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13091 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13118 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13123 | 14 | — | 0160-examples.js |
| runStarter | 13137 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13147 | 1 | — | 0160-examples.js |
| useExample | 13289 | 4 | — | 0160-examples.js |
| openExamples | 13293 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13329 | 8 | — | 0170-catalogs.js |
| readCatalog | 13344 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13410 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13418 | 7 | — | 0170-catalogs.js |
| catName | 13466 | 1 | — | 0170-catalogs.js |
| openCatalog | 13636 | 67 | — | 0170-catalogs.js |
| localName | 13708 | 8 | — | 0170-catalogs.js |
| catalogRow | 13716 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13756 | 6 | — | 0170-catalogs.js |
| argSep | 13764 | 1 | — | 0170-catalogs.js |
| syntaxText | 13765 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13776 | 4 | — | 0170-catalogs.js |
| useItem | 13780 | 5 | — | 0170-catalogs.js |
| unitText | 13823 | 5 | — | 0170-catalogs.js |
| loadSugData | 13828 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13835 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13863 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13879 | 15 | — | 0170-catalogs.js |
| unitsIn | 13896 | 14 | — | 0170-catalogs.js |
| unitNote | 13910 | 1 | — | 0170-catalogs.js |
| conversionChips | 13950 | 13 | — | 0170-catalogs.js |
| nameChips | 13965 | 40 | — | 0170-catalogs.js |
| unitCategory | 14006 | 4 | — | 0170-catalogs.js |
| showSuggest | 14010 | 11 | — | 0170-catalogs.js |
| applySuggest | 14022 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14048 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14090 | 62 | — | 0170-catalogs.js |
| argContext | 14158 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14176 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14213 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14245 | 1 | — | 0180-plot.js |
| topParts | 14247 | 12 | — | 0180-plot.js |
| topEquals | 14260 | 9 | — | 0180-plot.js |
| polarText | 14270 | 1 | — | 0180-plot.js |
| lineItems | 14272 | 28 | — | 0180-plot.js |
| equal2dKey | 14304 | 1 | — | 0180-plot.js |
| equal2dFor | 14305 | 9 | — | 0180-plot.js |
| plotItems | 14314 | 7 | — | 0180-plot.js |
| itemDefines | 14324 | 1 | — | 0180-plot.js |
| boxKind | 14339 | 1 | — | 0180-plot.js |
| tRange | 14341 | 1 | — | 0180-plot.js |
| sampleCurve | 14343 | 28 | — | 0180-plot.js |
| marchCells | 14373 | 48 | — | 0180-plot.js |
| gridAxis | 14421 | 1 | — | 0180-plot.js |
| computeImplicit | 14423 | 50 | — | 0180-plot.js |
| implicitWindow | 14474 | 8 | — | 0180-plot.js |
| shownExpr | 14485 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14497 | 1 | — | 0190-sliders.js |
| fkLetters | 14500 | 4 | — | 0190-sliders.js |
| sliderLetters | 14504 | 10 | — | 0190-sliders.js |
| withSliders | 14515 | 4 | — | 0190-sliders.js |
| sliderOf | 14522 | 9 | — | 0190-sliders.js |
| sliderSet | 14531 | 5 | — | 0190-sliders.js |
| sliderValues | 14536 | 5 | — | 0190-sliders.js |
| sliderShown | 14541 | 1 | — | 0190-sliders.js |
| sliderBox | 14544 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14672 | 22 | — | 0190-sliders.js |
| sliderGif | 14696 | 39 | — | 0190-sliders.js |
| frameWithBand | 14736 | 12 | — | 0190-sliders.js |
| closedCurve | 14750 | 6 | — | 0190-sliders.js |
| selfCrossings | 14762 | 35 | — | 0190-sliders.js |
| crossesItself | 14797 | 40 | — | 0190-sliders.js |
| polarCover | 14846 | 42 | — | 0190-sliders.js |
| overlapShare | 14888 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14928 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14959 | 1 | — | 0190-sliders.js |
| curveValue | 14960 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14981 | 23 | — | 0190-sliders.js |
| computeCurves | 15004 | 12 | — | 0190-sliders.js |
| curvesBox | 15017 | 8 | — | 0190-sliders.js |
| drawCurves | 15025 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15045 | 10 | — | 0190-sliders.js |
| openPlot | 15055 | 213 | — | 0190-sliders.js |
| openPlotWith | 15276 | 30 | — | 0190-sliders.js |
| askEngine | 15311 | 4 | — | 0190-sliders.js |
| askNumber | 15320 | 4 | — | 0190-sliders.js |
| askText | 15326 | 1 | — | 0190-sliders.js |
| withoutC | 15330 | 8 | — | 0190-sliders.js |
| applyPending | 15339 | 45 | — | 0190-sliders.js |
| compute | 15398 | 100 | — | 0190-sliders.js |
| autoView | 15498 | 50 | — | 0190-sliders.js |
| ctlRoom | 15549 | 4 | — | 0190-sliders.js |
| withoutRoom | 15554 | 5 | — | 0190-sliders.js |
| gifRoom | 15560 | 5 | — | 0190-sliders.js |
| niceStep | 15565 | 6 | — | 0190-sliders.js |
| fmt | 15572 | 7 | — | 0190-sliders.js |
| gridValues | 15581 | 8 | — | 0190-sliders.js |
| viewOk | 15590 | 4 | — | 0190-sliders.js |
| draw | 15594 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15705 | 27 | — | 0190-sliders.js |
| shortValue | 15734 | 10 | — | 0190-sliders.js |
| zoom | 15744 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15775 | 134 | — | 0190-sliders.js |
| showPoint | 15909 | 22 | — | 0190-sliders.js |
| setItems | 15932 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15964 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16012 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16013 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16018 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16037 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16041 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16042 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16057 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16086 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16100 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16125 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16200 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16212 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16226 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16232 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16241 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16267 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16285 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16309 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16321 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16333 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16335 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16343 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16363 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16386 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16396 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16410 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16438 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16444 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16468 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16488 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16511 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16517 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16525 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16547 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16578 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16584 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16594 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16626 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16646 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16648 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16658 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16676 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16684 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16693 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16723 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16735 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16748 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16750 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16755 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16761 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16762 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16764 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16765 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16772 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16782 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16790 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16842 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16863 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16868 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16876 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16891 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16923 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16992 | 65 | — | 0230-area.js |
| syncAreaBox | 17058 | 8 | — | 0230-area.js |
| setAreaOpen | 17068 | 11 | — | 0230-area.js |
| revToggled | 17081 | 11 | — | 0230-area.js |
| revFailed | 17100 | 6 | — | 0230-area.js |
| revLit | 17106 | 1 | — | 0230-area.js |
| revTo3d | 17107 | 25 | — | 0230-area.js |
| revHint | 17134 | 13 | — | 0230-area.js |
| revReady | 17149 | 7 | — | 0230-area.js |
| buildShapes | 17160 | 27 | — | 0230-area.js |
| buildShapes2d | 17187 | 1 | — | 0230-area.js |
| drawShape2d | 17190 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17202 | 23 | — | 0230-area.js |
| areaG | 17225 | 1 | — | 0230-area.js |
| areaTyped | 17229 | 1 | — | 0230-area.js |
| areaPairChanged | 17230 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17302 | 16 | — | 0230-area.js |
| findCrossings | 17322 | 52 | — | 0230-area.js |
| crossingsOver | 17377 | 12 | — | 0230-area.js |
| short | 17390 | 1 | — | 0230-area.js |
| splitRoots | 17392 | 8 | — | 0230-area.js |
| computeArea | 17403 | 12 | — | 0230-area.js |
| areaNotDrawn | 17416 | 10 | — | 0230-area.js |
| areaKey | 17427 | 4 | — | 0230-area.js |
| showAreaMode | 17431 | 7 | — | 0230-area.js |
| setAreaMode | 17438 | 11 | — | 0230-area.js |
| revealArea | 17450 | 9 | — | 0230-area.js |
| computeAreaOnly | 17460 | 95 | — | 0230-area.js |
| seriesY | 17557 | 11 | — | 0230-area.js |
| drawArea | 17568 | 88 | — | 0230-area.js |
| fmtK | 17657 | 5 | — | 0230-area.js |
| revState | 17663 | 4 | — | 0230-area.js |
| revUndoable | 17667 | 12 | — | 0230-area.js |
| revRestore | 17679 | 7 | — | 0230-area.js |
| revOpen | 17687 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17706 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17707 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17709 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17714 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17726 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17729 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17742 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17757 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17806 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17813 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17820 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17831 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17854 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17875 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17889 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17899 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17903 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17958 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17960 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18106 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18133 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18224 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18370 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18402 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18415 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18431 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18432 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18434 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18446 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18459 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18466 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18470 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18481 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18687 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18704 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18870 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18888 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18891 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18915 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18935 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18942 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18967 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18980 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19046 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19159 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19194 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19207 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19237 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19259 | 1 | — | 0260-volume.js |
| shapeTo3d | 19261 | 7 | — | 0260-volume.js |
| buildVolume3d | 19268 | 146 | — | 0260-volume.js |
| volumeAuto | 19416 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19428 | 7 | — | 0260-volume.js |
| drawSphere | 19437 | 26 | — | 0260-volume.js |
| clearVolume | 19464 | 8 | — | 0260-volume.js |
| setVolumeShade | 19474 | 15 | — | 0260-volume.js |
| solidNow | 19497 | 7 | — | 0260-volume.js |
| showSolidValues | 19504 | 17 | — | 0260-volume.js |
| solidRefresh | 19522 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19527 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19534 | 30 | — | 0260-volume.js |
| volumeSetup | 19565 | 10 | — | 0260-volume.js |
| realRegion | 19585 | 10 | — | 0260-volume.js |
| findRealRegion | 19595 | 58 | — | 0260-volume.js |
| signChanges | 19654 | 9 | — | 0260-volume.js |
| polar | 19663 | 1 | — | 0260-volume.js |
| regionExpr | 19666 | 6 | — | 0260-volume.js |
| regionNumeric | 19674 | 10 | — | 0260-volume.js |
| regionDigits | 19685 | 1 | — | 0260-volume.js |
| regionExact | 19691 | 1 | — | 0260-volume.js |
| regionIntegral | 19694 | 8 | — | 0260-volume.js |
| aboutValue | 19703 | 1 | — | 0260-volume.js |
| computeVolume | 19706 | 32 | — | 0260-volume.js |
| encOffer | 19741 | 9 | — | 0260-volume.js |
| computeSurface | 19752 | 71 | — | 0260-volume.js |
| encD | 19846 | 1 | — | 0260-volume.js |
| encGrid | 19848 | 5 | — | 0260-volume.js |
| encParts | 19854 | 22 | — | 0260-volume.js |
| encEdge | 19878 | 14 | — | 0260-volume.js |
| nearSimples | 19893 | 12 | — | 0260-volume.js |
| nearSimple | 19905 | 1 | — | 0260-volume.js |
| shiftSq | 19907 | 1 | — | 0260-volume.js |
| encValues | 19909 | 1 | — | 0260-volume.js |
| encRound | 19911 | 39 | — | 0260-volume.js |
| encRect | 19952 | 33 | — | 0260-volume.js |
| encSum | 19987 | 28 | — | 0260-volume.js |
| encNumeric | 20017 | 6 | — | 0260-volume.js |
| encText | 20024 | 12 | — | 0260-volume.js |
| encExpr | 20038 | 13 | — | 0260-volume.js |
| encIntegral | 20053 | 20 | — | 0260-volume.js |
| encRegion | 20076 | 34 | — | 0260-volume.js |
| computeEnclosed | 20111 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20202 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20215 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20227 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20248 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20250 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20350 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20423 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20440 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20440 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20442 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20450 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20465 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20473 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20479 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20514 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20524 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20536 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20620 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20626 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20635 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20716 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20725 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20750 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20781 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20847 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20867 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20880 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20891 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20892 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20898 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20956 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20958 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20998 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21013 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21019 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21043 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21052 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21087 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21094 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21097 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21104 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21122 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21129 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21157 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21163 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21164 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21354 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21367 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21417 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21425 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21441 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21475 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21493 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21494 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21501 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21507 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21519 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21524 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21539 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21558 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21579 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21629 | 10 | — | 0290-3d-plot-1.js |
| labText | 21640 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21643 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21644 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21655 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21670 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21675 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21694 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21709 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21738 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21740 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21742 | 1 | — | 0290-3d-plot-1.js |
| digits | 21744 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21754 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21758 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21765 | 29 | — | 0290-3d-plot-1.js |
| digText | 21795 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21804 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21806 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21808 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21812 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21824 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21904 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21913 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21929 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21936 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22111 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22138 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22167 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22188 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22200 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22213 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22226 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22284 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22287 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22316 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22394 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22425 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22466 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22511 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22518 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22524 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22533 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22538 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22544 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22545 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22546 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22550 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22551 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22552 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22560 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22612 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22636 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22693 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22723 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22756 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22780 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22787 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22846 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22853 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23064 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23083 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23126 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23129 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23130 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23132 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23136 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23142 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23257 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23306 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23326 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23461 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23474 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23531 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23652 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23817 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23860 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24061 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24082 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24084 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24095 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24114 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24145 | 1 | — | 0310-3d-plot-3.js |
| pp | 24147 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24150 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24157 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24167 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24174 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24212 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24252 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24260 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24267 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24297 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24299 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24306 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24323 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24337 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24412 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24527 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24597 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24626 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24679 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24704 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24763 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24775 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25027 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25031 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25818 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25831 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25852 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25883 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26103 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26106 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26115 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26120 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26128 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26129 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26135 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26146 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26147 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26193 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26207 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26227 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26250 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26274 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26294 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26311 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26316 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26322 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26336 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26337 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26362 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26388 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26402 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26426 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26439 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26466 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27010 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27016 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27020 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27021 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27022 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27028 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27047 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27105 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27109 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27115 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27123 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27136 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27341 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27398 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27401 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27404 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27405 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27406 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27432 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27439 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27451 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27460 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27480 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27503 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27509 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27513 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27532 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27570 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27614 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27648 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27650 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27651 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27657 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27659 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27671 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27684 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27696 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27707 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27726 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27739 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27761 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27768 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27780 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27785 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27830 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27858 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27873 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27921 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28169 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28194 | 14 | — | 0380-user-definitions.js |
| noteNames | 28209 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28228 | 8 | — | 0380-user-definitions.js |
| noArgument | 28237 | 1 | — | 0380-user-definitions.js |
| savedForm | 28239 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28244 | 30 | — | 0380-user-definitions.js |
| renameDef | 28278 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28289 | 5 | — | 0380-user-definitions.js |
| defsNow | 28339 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28345 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28361 | 1 | — | 0380-user-definitions.js |
| openDefs | 28362 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28517 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28525 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28544 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28579 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28590 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28591 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28603 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28610 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28619 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28623 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28671 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28683 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28704 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28716 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28729 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28742 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28743 | 31 | — | 0400-history-search-selection.js |
| selKey | 28779 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28780 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28804 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28829 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28837 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28866 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28873 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28887 | 15 | — | 0400-history-search-selection.js |
| putSum | 28903 | 35 | — | 0400-history-search-selection.js |
| selMore | 28938 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 28976 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28981 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28993 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28994 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29010 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29019 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29056 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29070 | 7 | — | 0410-memory-keys.js |
| showMemory | 29077 | 12 | — | 0410-memory-keys.js |
| memOp | 29095 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29115 | 1 | — | 0410-memory-keys.js |
| memRecall | 29124 | 3 | — | 0410-memory-keys.js |
| memAdd | 29129 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29201 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29219 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29234 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29251 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29256 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29273 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29283 | 5 | — | 0420-what-is-new.js |
| CARDS | 29290 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29299 | 5 | — | 0420-what-is-new.js |
| closeNews | 29306 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29307 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29351 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29374 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29375 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29378 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29389 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29419 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29425 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29433 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29438 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29447 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29497 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29499 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29515 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29525 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29535 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29543 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29545 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29566 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29588 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29606 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29615 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29632 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29635 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29641 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29650 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29660 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29671 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29696 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29700 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29707 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29728 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29729 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29743 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29749 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29755 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29770 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29874 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29881 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29909 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29915 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29924 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29931 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29938 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29944 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29949 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29954 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29955 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29956 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29965 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29970 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29981 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29988 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30012 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30015 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30029 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30030 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30039 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30070 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30080 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30085 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30088 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30091 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30095 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30106 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30125 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30365 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30382 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30384 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30392 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30396 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30403 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30412 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30419 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30426 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30449 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30450 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30454 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30466 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30480 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30542 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30575 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30662 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30679 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30684 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30690 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30728 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30730 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30732 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30735 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30742 | 1 | — | 0440-everyday-calculations.js |
| grown | 30745 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30747 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30827 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30829 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30869 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30878 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30879 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30881 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30881 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30885 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30888 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30892 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30892 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30894 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30895 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30896 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30900 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30913 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30917 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30918 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30922 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30981 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30993 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31003 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31101 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31175 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31226 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31303 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31347 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31357 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31419 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31426 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31428 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31448 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31449 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31450 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31452 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31455 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31456 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31502 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31517 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31521 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31527 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31533 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31580 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31596 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31598 | 5 | — | 0460-statistics-1.js |
| statNum | 31604 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31619 | 5 | — | 0460-statistics-1.js |
| statVal | 31628 | 4 | — | 0460-statistics-1.js |
| statPlain | 31640 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31651 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31663 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31675 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31688 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31695 | 4 | — | 0460-statistics-1.js |
| statMedian | 31705 | 1 | — | 0460-statistics-1.js |
| statSum | 31709 | 5 | — | 0460-statistics-1.js |
| statDevs | 31716 | 4 | — | 0460-statistics-1.js |
| statOne | 31721 | 17 | — | 0460-statistics-1.js |
| allSame | 31741 | 1 | — | 0460-statistics-1.js |
| statLine | 31744 | 17 | — | 0460-statistics-1.js |
| statR2 | 31764 | 9 | — | 0460-statistics-1.js |
| statModels | 31774 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31899 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31913 | 1 | — | 0460-statistics-1.js |
| notePut | 31914 | 1 | — | 0460-statistics-1.js |
| noteSum | 31915 | 1 | — | 0460-statistics-1.js |
| cellPut | 31918 | 1 | — | 0460-statistics-1.js |
| cellSum | 31919 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31920 | 21 | — | 0460-statistics-1.js |
| slipKey | 31969 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31971 | 155 | — | 0460-statistics-1.js |
| importDecode | 32143 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32161 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32182 | 7 | — | 0460-statistics-1.js |
| importParse | 32190 | 33 | — | 0460-statistics-1.js |
| importFailText | 32223 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32237 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32252 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32328 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32352 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32358 | 2 | — | 0460-statistics-1.js |
| noteWord | 32362 | 1 | — | 0460-statistics-1.js |
| noteUses | 32364 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32378 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33091 | 9 | — | 0470-statistics-2.js |
| DISTS | 33101 | 7 | — | 0470-statistics-2.js |
| distCheck | 33110 | 7 | — | 0470-statistics-2.js |
| distPdf | 33118 | 14 | — | 0470-statistics-2.js |
| distMoments | 33153 | 7 | — | 0470-statistics-2.js |
| distRange | 33160 | 8 | — | 0470-statistics-2.js |
| distExpr | 33174 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33189 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33209 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33252 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33280 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33296 | 8 | — | 0470-statistics-2.js |
| tickNum | 33304 | 1 | — | 0470-statistics-2.js |
| binStep | 33308 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33319 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33321 | 1 | — | 0470-statistics-2.js |
| statsNow | 33327 | 1 | — | 0470-statistics-2.js |
| statsWith | 33334 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33346 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33369 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33383 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34139 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34145 | 5 | — | 0470-statistics-2.js |
| unitKind | 34163 | 1 | — | 0470-statistics-2.js |
| convUnits | 34166 | 1 | — | 0470-statistics-2.js |
| unitShort | 34168 | 1 | — | 0470-statistics-2.js |
| unitName | 34170 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34172 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34173 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34175 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34177 | 4 | — | 0470-statistics-2.js |
| plainText | 34187 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34189 | 6 | — | 0470-statistics-2.js |
| currencySign | 34196 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34203 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34209 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34211 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34214 | 1 | — | 0470-statistics-2.js |
| unitParts | 34216 | 13 | — | 0470-statistics-2.js |
| unitWords | 34230 | 1 | — | 0470-statistics-2.js |
| unitFind | 34232 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34254 | 33 | — | 0470-statistics-2.js |
| openConverter | 34289 | 5 | — | 0470-statistics-2.js |
| convertPane | 34301 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34308 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34772 | 7 | — | 0480-tools-1.js |
| toolTexts | 34784 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34797 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34806 | 4 | — | 0480-tools-1.js |
| toolMoment | 34815 | 1 | — | 0480-tools-1.js |
| toolCopy | 34816 | 1 | — | 0480-tools-1.js |
| toolKeep | 34817 | 1 | — | 0480-tools-1.js |
| toolMemo | 34819 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34820 | 1 | — | 0480-tools-1.js |
| itApi | 34821 | 8 | — | 0480-tools-1.js |
| loadCAD | 34830 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34836 | 4 | — | 0480-tools-1.js |
| cadApi | 34840 | 12 | — | 0480-tools-1.js |
| openCAD | 34852 | 4 | — | 0480-tools-1.js |
| pickCad | 34858 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34883 | 8 | — | 0480-tools-1.js |
| cadArrived | 34891 | 26 | — | 0480-tools-1.js |
| loadAR | 34918 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34921 | 4 | — | 0480-tools-1.js |
| arApi | 34927 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34934 | 3 | — | 0480-tools-1.js |
| loadTech | 34940 | 4 | — | 0480-tools-1.js |
| jsonOf | 34944 | 1 | — | 0480-tools-1.js |
| techApi | 34945 | 23 | — | 0480-tools-1.js |
| openTech | 34968 | 3 | — | 0480-tools-1.js |
| openToolLine | 34972 | 1 | — | 0480-tools-1.js |
| itKindOf | 34977 | 17 | — | 0480-tools-1.js |
| itWork | 34994 | 4 | — | 0480-tools-1.js |
| itPreview | 34999 | 8 | — | 0480-tools-1.js |
| itCommit | 35008 | 13 | — | 0480-tools-1.js |
| updateItBand | 35024 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35040 | 3 | — | 0480-tools-1.js |
| useTool | 35043 | 12 | — | 0480-tools-1.js |
| toolRow | 35055 | 5 | — | 0480-tools-1.js |
| openTools | 35061 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35131 | 2 | — | 0480-tools-1.js |
| PV | 35134 | 23 | — | 0480-tools-1.js |
| PHYS | 35159 | 146 | — | 0480-tools-1.js |
| typedSig | 35307 | 8 | — | 0480-tools-1.js |
| sigRound | 35319 | 17 | — | 0480-tools-1.js |
| unitShow | 35337 | 1 | — | 0480-tools-1.js |
| supNum | 35338 | 1 | — | 0480-tools-1.js |
| unitDim | 35341 | 8 | — | 0480-tools-1.js |
| closedExpr | 35352 | 1 | — | 0480-tools-1.js |
| physValue | 35353 | 16 | — | 0480-tools-1.js |
| physParse | 35370 | 6 | — | 0480-tools-1.js |
| physAsk | 35389 | 1 | — | 0480-tools-1.js |
| physGate | 35391 | 25 | — | 0480-tools-1.js |
| physSolve | 35416 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35468 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35665 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35666 | 1 | — | 0480-tools-1.js |
| prRng | 35669 | 5 | — | 0480-tools-1.js |
| prGcd | 35674 | 1 | — | 0480-tools-1.js |
| prQ | 35675 | 1 | — | 0480-tools-1.js |
| prQtext | 35676 | 1 | — | 0480-tools-1.js |
| prPoly | 35679 | 9 | — | 0480-tools-1.js |
| prMake | 35689 | 75 | — | 0480-tools-1.js |
| prSteps | 35765 | 1 | — | 0480-tools-1.js |
| prAsk | 35766 | 6 | — | 0480-tools-1.js |
| prAnswer | 35773 | 8 | — | 0480-tools-1.js |
| prParts | 35782 | 7 | — | 0480-tools-1.js |
| prJudge | 35790 | 23 | — | 0480-tools-1.js |
| prHint | 35814 | 11 | — | 0480-tools-1.js |
| prRedo | 35825 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35826 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35827 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35831 | 2 | — | 0480-tools-1.js |
| prIsIT | 35833 | 1 | — | 0480-tools-1.js |
| prSub | 35834 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35835 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35836 | 76 | — | 0480-tools-1.js |
| prAskIT | 35912 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35938 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35950 | 18 | — | 0480-tools-1.js |
| prHintIT | 35969 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35997 | 32 | — | 0480-tools-1.js |
| itGoName | 36145 | 6 | — | 0490-tools-2.js |
| itGo | 36151 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36156 | 23 | — | 0490-tools-2.js |
| openITIndex | 36179 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36193 | 13 | — | 0490-tools-2.js |
| prPrint | 36206 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36216 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36326 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36410 | 1 | — | 0490-tools-2.js |
| cardOf | 36419 | 1 | — | 0490-tools-2.js |
| levelName | 36420 | 1 | — | 0490-tools-2.js |
| openLearn | 36421 | 31 | — | 0490-tools-2.js |
| cardGraph | 36453 | 37 | — | 0490-tools-2.js |
| cardExample | 36494 | 18 | — | 0490-tools-2.js |
| cardSection | 36512 | 1 | — | 0490-tools-2.js |
| symLearned | 36529 | 1 | — | 0490-tools-2.js |
| symDictInto | 36530 | 25 | — | 0490-tools-2.js |
| symExample | 36559 | 7 | — | 0490-tools-2.js |
| symSlider | 36567 | 28 | — | 0490-tools-2.js |
| openSymCard | 36596 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36623 | 33 | — | 0490-tools-2.js |
| openCard | 36657 | 35 | — | 0490-tools-2.js |
| autoArgs | 36693 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36694 | 27 | — | 0490-tools-2.js |
| keyWhere | 36725 | 8 | — | 0490-tools-2.js |
| howShown | 36733 | 1 | — | 0490-tools-2.js |
| howGo | 36734 | 1 | — | 0490-tools-2.js |
| howRow | 36735 | 9 | — | 0490-tools-2.js |
| cardForLine | 36745 | 24 | — | 0490-tools-2.js |
| cardKeys | 36770 | 1 | — | 0490-tools-2.js |
| cardHow | 36775 | 7 | — | 0490-tools-2.js |
| lsE | 36783 | 1 | — | 0490-tools-2.js |
| lsS | 36784 | 1 | — | 0490-tools-2.js |
| ownText | 36786 | 1 | — | 0490-tools-2.js |
| lessonFill | 36797 | 10 | — | 0490-tools-2.js |
| prHow | 36809 | 1 | — | 0490-tools-2.js |
| unitSheet | 36812 | 10 | — | 0490-tools-2.js |
| newestLine | 36825 | 1 | — | 0490-tools-2.js |
| openToolId | 36826 | 1 | — | 0490-tools-2.js |
| open3dTry | 36828 | 7 | — | 0490-tools-2.js |
| needLine | 36835 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36836 | 36 | — | 0490-tools-2.js |
| openAppCard | 36872 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36891 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36896 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36904 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36914 | 22 | — | 0490-tools-2.js |
| typedForms | 36936 | 8 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36948 | 8 | — | 0500-lists.js |
| openLists | 36956 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36980 | 2 | — | 0510-result-actions.js |
| copyActs | 36982 | 1 | — | 0510-result-actions.js |
| valueSheet | 36983 | 6 | — | 0510-result-actions.js |
| resultSheet | 36997 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37010 | 7 | — | 0510-result-actions.js |
| keepResult | 37025 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37035 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37215 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37423 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37465 | 1 | — | 0520-settings.js |
| updateChips | 37466 | 12 | — | 0520-settings.js |
| fitBar | 37486 | 6 | — | 0520-settings.js |
| fitEntry | 37511 | 33 | — | 0520-settings.js |
| fieldInSight | 37546 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37556 | 10 | — | 0520-settings.js |
| precisionOther | 37567 | 6 | — | 0520-settings.js |
| cycle | 37573 | 7 | — | 0520-settings.js |
| quickNow | 37584 | 1 | — | 0520-settings.js |
| quickSheet | 37585 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37607 | 6 | — | 0520-settings.js |
| saveSettings | 37618 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37636 | 5 | — | 0530-about.js |
| shareApp | 37642 | 6 | — | 0530-about.js |
| sendFeedback | 37650 | 9 | — | 0530-about.js |
| openAbout | 37659 | 53 | — | 0530-about.js |
| loadLicenses | 37713 | 10 | — | 0530-about.js |
| openLicenses | 37723 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37752 | 1 | — | 0540-pro.js |
| proPrompt | 37758 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37795 | 5 | — | 0540-pro.js |
| openTerms | 37803 | 1 | — | 0540-pro.js |
| cautionLine | 37809 | 4 | — | 0540-pro.js |
| joinSentences | 37814 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37819 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37831 | 1 | — | 0540-pro.js |
| PRO_LINE | 37833 | 24 | — | 0540-pro.js |
| PRO_INFO | 37858 | 32 | — | 0540-pro.js |
| proFeatures | 37894 | 7 | — | 0540-pro.js |
| proIco | 37924 | 6 | — | 0540-pro.js |
| freeFeatures | 37931 | 6 | — | 0540-pro.js |
| openPro | 37937 | 7 | — | 0540-pro.js |
| proStrip | 37948 | 18 | — | 0540-pro.js |
| fillPro | 37966 | 78 | — | 0540-pro.js |
| buyPro | 38044 | 4 | — | 0540-pro.js |
| restorePro | 38048 | 5 | — | 0540-pro.js |
| proChanged | 38054 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38070 | 30 | — | 0550-export.js |
| plainNumber | 38105 | 4 | — | 0550-export.js |
| clearHistImport | 38117 | 4 | histImport | 0550-export.js |
| importHistory | 38121 | 6 | histImport | 0550-export.js |
| csvContext | 38142 | 6 | — | 0550-export.js |
| readContext | 38148 | 13 | — | 0550-export.js |
| mapSnapshot | 38161 | 1 | — | 0550-export.js |
| fitFormOk | 38166 | 1 | — | 0550-export.js |
| histArith | 38167 | 1 | — | 0550-export.js |
| histValueOk | 38168 | 1 | — | 0550-export.js |
| saysExact | 38171 | 1 | — | 0550-export.js |
| keptValueOk | 38172 | 1 | — | 0550-export.js |
| histDec | 38180 | 1 | — | 0550-export.js |
| histStale | 38191 | 1 | — | 0550-export.js |
| histOwn | 38193 | 1 | — | 0550-export.js |
| histKindCell | 38194 | 1 | — | 0550-export.js |
| histValueCell | 38202 | 1 | — | 0550-export.js |
| histSolFits | 38205 | 9 | — | 0550-export.js |
| histValueFits | 38217 | 21 | — | 0550-export.js |
| histToolFromFile | 38242 | 15 | — | 0550-export.js |
| exprForm | 38261 | 1 | — | 0550-export.js |
| histKeyExpr | 38262 | 1 | — | 0550-export.js |
| histFromComma | 38264 | 7 | — | 0550-export.js |
| histFromFile | 38275 | 6 | — | 0550-export.js |
| histExprFromFile | 38284 | 4 | — | 0550-export.js |
| histMinute | 38290 | 1 | — | 0550-export.js |
| histFileSame | 38303 | 23 | — | 0550-export.js |
| histAnswerKey | 38329 | 6 | — | 0550-export.js |
| histSameLine | 38338 | 2 | — | 0550-export.js |
| renumberRead | 38344 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38359 | 6 | — | 0550-export.js |
| parseHistoryFile | 38366 | 100 | — | 0550-export.js |
| histCsvKey | 38491 | 1 | — | 0550-export.js |
| readHistoryFile | 38500 | 85 | histPinned | 0550-export.js |
| historyFileText | 38589 | 1 | — | 0550-export.js |
| exportHistory | 38592 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38616 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38621 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38629 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38639 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38645 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38654 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38672 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38702 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38725 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38737 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38748 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38789 | 7 | — | 0570-back-pause.js |
| resetKeys | 38800 | 5 | — | 0570-back-pause.js |
| resetSheet | 38805 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38830 | 12 | — | 0570-back-pause.js |
| undoReady | 38844 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38848 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38850 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38853 | 7 | — | 0570-back-pause.js |
| resetAll | 38860 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38890 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38899 | 23 | — | 0570-back-pause.js |
| defsOf | 38922 | 1 | — | 0570-back-pause.js |
| namesGone | 38924 | 10 | — | 0570-back-pause.js |
| putBackLater | 38937 | 7 | — | 0570-back-pause.js |
| lostSheet | 38946 | 10 | — | 0570-back-pause.js |
| resetUndo | 38956 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39017 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39026 | 4 | — | 0570-back-pause.js |
| plainObj | 39030 | 1 | — | 0570-back-pause.js |
| keptInner | 39032 | 1 | — | 0570-back-pause.js |
| nameOk | 39034 | 1 | — | 0570-back-pause.js |
| textOk | 39035 | 1 | — | 0570-back-pause.js |
| defVarOk | 39036 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39037 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39040 | 2 | — | 0570-back-pause.js |
| backupValue | 39043 | 57 | — | 0570-back-pause.js |
| backupCheck | 39103 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39152 | 4 | — | 0570-back-pause.js |
| utf8Size | 39177 | 10 | — | 0570-back-pause.js |
| megabytes | 39187 | 1 | — | 0570-back-pause.js |
| groupedInt | 39188 | 1 | — | 0570-back-pause.js |
| backupOver | 39190 | 35 | — | 0570-back-pause.js |
| backupData | 39226 | 24 | — | 0570-back-pause.js |
| backupExport | 39250 | 31 | — | 0570-back-pause.js |
| backupSaved | 39282 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39296 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39314 | 13 | — | 0570-back-pause.js |
| backupArrived | 39328 | 7 | — | 0570-back-pause.js |
| backupSheet | 39336 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39366 | 1 | — | 0570-back-pause.js |
| defineEach | 39368 | 13 | — | 0570-back-pause.js |
| backupApply | 39381 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39432 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39433 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39466 | 3 | — | 0580-boot.js |
| activeSkin | 39469 | 1 | — | 0580-boot.js |
| skinFace | 39471 | 6 | — | 0580-boot.js |
| openSettingAt | 39478 | 8 | — | 0580-boot.js |
| openThemes | 39487 | 5 | — | 0580-boot.js |
| closeSkinTip | 39497 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39498 | 21 | skinTip | 0580-boot.js |
| tellBars | 39522 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39532 | 7 | — | 0580-boot.js |
| addKeyHint | 39540 | 4 | — | 0580-boot.js |
| syncKeyHints | 39544 | 6 | — | 0580-boot.js |
| fitKeyHints | 39552 | 13 | — | 0580-boot.js |
| applyTheme | 39566 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39597 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39622 | 18 | — | 0580-boot.js |
| chooseLanguage | 39643 | 5 | — | 0580-boot.js |
| langAutoLabel | 39649 | 5 | — | 0580-boot.js |
| langAutoNote | 39654 | 1 | — | 0580-boot.js |
| setLanguage | 39655 | 27 | — | 0580-boot.js |
| laterScript | 39711 | 23 | — | 0580-boot.js |
| holdTaps | 39736 | 18 | — | 0580-boot.js |
| readKatex | 39755 | 19 | — | 0580-boot.js |
| wordsMoved | 39778 | 7 | — | 0580-boot.js |
| afterStart | 39785 | 1 | — | 0580-boot.js |
| boot | 39786 | 37 | — | 0580-boot.js |
| startEngine | 39825 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39827 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39874 | 7 | — | 0580-boot.js |
