# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,711、ページの関数の一番上の関数 1,823、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25023 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33252 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32247 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26443 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5983 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34175 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24767 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27898 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30032 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15090 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37037 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18475 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27113 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23852 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9971 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21158 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35326 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22845 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21930 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18698 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12470 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23644 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31840 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28334 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19262 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35021 | 146 | tools | 0480-tools-1.js |
| revShells | 17954 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18218 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5281 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15794 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12640 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2951 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11711 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28515 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9079 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28628 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32119 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 60 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| sugData | 13830 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39237 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5905 | 4 | 2 | commit, commitWork |
| stopping | 5905 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39302 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1934 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2033 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3747 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5905 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13151 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13830 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37931 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38545 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3747 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| keysFolded | 2497 | 6 | 1 | foldKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29448 | 4 | 1 | digitsMark |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37443 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3747 | 2 | 1 | exprChanged |
| busyTimer | 5905 | 2 | 1 | commitWork |
| flashTimer | 6276 | 2 | 1 | flashRecorded |
| iRad | 16208 | 2 | 1 | computeCurveSolid |
| engineError | 37443 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |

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
| formatProblem | 1283 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1333 | 8 | — | 0060-pro.js |
| proOffered | 1341 | 1 | — | 0060-pro.js |
| hasPro | 1342 | 1 | — | 0060-pro.js |
| proGate | 1413 | 6 | — | 0060-pro.js |
| maxPrecision | 1419 | 1 | — | 0060-pro.js |
| try3dLeft | 1429 | 4 | — | 0060-pro.js |
| can3d | 1433 | 1 | — | 0060-pro.js |
| may3d | 1435 | 1 | — | 0060-pro.js |
| open3dOk | 1437 | 6 | — | 0060-pro.js |
| startTry3d | 1443 | 6 | — | 0060-pro.js |
| endTry3d | 1450 | 7 | — | 0060-pro.js |
| showTry3d | 1457 | 1 | — | 0060-pro.js |
| trycadLeft | 1462 | 1 | — | 0060-pro.js |
| trycadMark | 1466 | 1 | — | 0060-pro.js |
| trycadWasOn | 1467 | 1 | — | 0060-pro.js |
| cadOk | 1468 | 12 | — | 0060-pro.js |
| endTrycad | 1480 | 6 | — | 0060-pro.js |
| left3d | 1488 | 6 | — | 0060-pro.js |
| reviewApi | 1518 | 4 | — | 0060-pro.js |
| reviewRec | 1522 | 1 | — | 0060-pro.js |
| installTime | 1530 | 6 | — | 0060-pro.js |
| reviewWhy | 1537 | 22 | — | 0060-pro.js |
| reviewMoment | 1560 | 6 | — | 0060-pro.js |
| askReview | 1566 | 6 | — | 0060-pro.js |
| reviewNote | 1572 | 1 | — | 0060-pro.js |
| noteUse | 1578 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1583 | 9 | — | 0060-pro.js |
| reviewDone | 1593 | 7 | — | 0060-pro.js |
| decimalsOnly | 1607 | 1 | — | 0060-pro.js |
| withFraction | 1609 | 1 | — | 0060-pro.js |
| optsFor | 1610 | 4 | — | 0060-pro.js |
| addNotes | 1617 | 4 | — | 0060-pro.js |
| exactBeside | 1624 | 4 | — | 0060-pro.js |
| plainerForms | 1628 | 19 | — | 0060-pro.js |
| engineOpts | 1647 | 7 | — | 0060-pro.js |
| timeLimit | 1679 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1697 | 14 | — | 0070-history.js |
| histLineCheck | 1739 | 16 | — | 0070-history.js |
| validAnsNo | 1755 | 1 | — | 0070-history.js |
| histNoOf | 1773 | 1 | — | 0070-history.js |
| numberLines | 1776 | 6 | histNo | 0070-history.js |
| ansSkip | 1791 | 1 | — | 0070-history.js |
| setAnsNos | 1800 | 4 | ansNos | 0070-history.js |
| ansOf | 1806 | 13 | — | 0070-history.js |
| ansFollowHistory | 1821 | 9 | — | 0070-history.js |
| ansOfNow | 1831 | 7 | — | 0070-history.js |
| keepAsAns | 1840 | 15 | — | 0070-history.js |
| ansAgain | 1855 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1878 | 6 | — | 0070-history.js |
| ansNowAt | 1885 | 6 | — | 0070-history.js |
| toAsk | 1906 | 1 | — | 0070-history.js |
| askUses | 1907 | 16 | — | 0070-history.js |
| saveHistoryNow | 1924 | 1 | — | 0070-history.js |
| trimHistory | 1927 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1987 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1993 | 1 | — | 0080-elements-1.js |
| histUser | 1994 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1995 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2021 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2036 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2047 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2069 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2075 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 46 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFields | 2392 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2409 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2455 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2478 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2479 | 12 | — | 0080-elements-1.js |
| foldKeys | 2498 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2514 | 35 | — | 0080-elements-1.js |
| setPage | 2549 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2562 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2575 | 9 | — | 0080-elements-1.js |
| progOn | 2595 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2596 | 4 | — | 0080-elements-1.js |
| progType | 2601 | 7 | — | 0080-elements-1.js |
| progInt | 2609 | 5 | — | 0080-elements-1.js |
| progParts | 2614 | 11 | — | 0080-elements-1.js |
| progBand | 2626 | 10 | progEl | 0080-elements-1.js |
| progSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnClean | 2652 | 10 | — | 0080-elements-1.js |
| rpnItem | 2663 | 8 | — | 0080-elements-1.js |
| rpnLine | 2672 | 1 | — | 0080-elements-1.js |
| rpnFill | 2674 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2681 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2688 | 1 | — | 0080-elements-1.js |
| rpnSave | 2690 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2691 | 1 | — | 0080-elements-1.js |
| rpnKey | 2695 | 7 | — | 0080-elements-1.js |
| rpnArg | 2705 | 14 | — | 0080-elements-1.js |
| rpnWork | 2722 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2732 | 1 | — | 0080-elements-1.js |
| rpnTake | 2733 | 16 | — | 0080-elements-1.js |
| rpnOp | 2749 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2774 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2785 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2796 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2802 | 7 | — | 0080-elements-1.js |
| rpnShown | 2813 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2826 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2855 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2858 | 6 | — | 0080-elements-1.js |
| progRefresh | 2865 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2870 | 37 | — | 0080-elements-1.js |
| stepArrow | 2910 | 1 | — | 0080-elements-1.js |
| dropUndo | 2940 | 1 | — | 0080-elements-1.js |
| setExpr | 2943 | 5 | — | 0080-elements-1.js |
| nfOpts | 2952 | 1 | — | 0080-elements-1.js |
| tgt | 2956 | 1 | — | 0080-elements-1.js |
| boxed | 2956 | 1 | — | 0080-elements-1.js |
| targetChanged | 2959 | 1 | — | 0080-elements-1.js |
| boxSelected | 2961 | 1 | — | 0080-elements-1.js |
| stepOver | 2963 | 1 | — | 0080-elements-1.js |
| insert | 2964 | 34 | — | 0080-elements-1.js |
| naturalKey | 3003 | 17 | — | 0080-elements-1.js |
| naturalMove | 3022 | 11 | — | 0080-elements-1.js |
| mlOn | 3041 | 1 | — | 0080-elements-1.js |
| mlSetup | 3052 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3083 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3085 | 1 | — | 0080-elements-1.js |
| mlFromField | 3089 | 22 | — | 0080-elements-1.js |
| mlPlain | 3111 | 5 | — | 0080-elements-1.js |
| mlChanged | 3118 | 9 | — | 0080-elements-1.js |
| mlText | 3127 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3128 | 2 | — | 0080-elements-1.js |
| mlWords | 3131 | 5 | — | 0080-elements-1.js |
| mlInsert | 3137 | 14 | — | 0080-elements-1.js |
| mlAction | 3152 | 8 | — | 0080-elements-1.js |
| action | 3160 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 3249 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3365 | 14 | — | 0080-elements-1.js |
| autosize | 3379 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3401 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3408 | 15 | — | 0080-elements-1.js |
| revealX | 3423 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3446 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3481 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3482 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3518 | 1 | — | 0086-key-modes.js |
| kmParen | 3520 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3526 | 5 | — | 0086-key-modes.js |
| kmBuild | 3531 | 12 | — | 0086-key-modes.js |
| firstModes | 3552 | 5 | — | 0086-key-modes.js |
| kmTitle | 3565 | 1 | — | 0086-key-modes.js |
| kmChoose | 3566 | 5 | — | 0086-key-modes.js |
| kmSet | 3571 | 4 | — | 0086-key-modes.js |
| kmSync | 3576 | 23 | — | 0086-key-modes.js |
| kmLeave | 3600 | 1 | — | 0086-key-modes.js |
| focusExpr | 3601 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3615 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3635 | 9 | — | 0090-elements-2.js |
| givenRead | 3651 | 61 | — | 0090-elements-2.js |
| stopped | 3713 | 1 | — | 0090-elements-2.js |
| partOnly | 3715 | 14 | — | 0090-elements-2.js |
| leftOver | 3730 | 4 | — | 0090-elements-2.js |
| normalizeField | 3737 | 7 | — | 0090-elements-2.js |
| draftNow | 3749 | 1 | — | 0090-elements-2.js |
| syncTyping | 3790 | 1 | — | 0090-elements-2.js |
| widthsNow | 3795 | 1 | — | 0090-elements-2.js |
| exprChanged | 3798 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3822 | 1 | — | 0090-elements-2.js |
| asRead | 3823 | 1 | — | 0090-elements-2.js |
| treeProblem | 3831 | 28 | — | 0090-elements-2.js |
| isOpen | 3860 | 1 | — | 0090-elements-2.js |
| updateMathView | 3864 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3897 | 9 | — | 0090-elements-2.js |
| mathMarks | 3909 | 9 | — | 0090-elements-2.js |
| naturalSource | 3924 | 8 | — | 0090-elements-2.js |
| revealAt | 3932 | 10 | — | 0090-elements-2.js |
| revealIn | 3943 | 5 | — | 0090-elements-2.js |
| inputNotes | 3994 | 72 | — | 0090-elements-2.js |
| withNotes | 4068 | 10 | — | 0090-elements-2.js |
| previewFor | 4080 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4105 | 9 | — | 0090-elements-2.js |
| previewRefs | 4117 | 9 | — | 0090-elements-2.js |
| stopPreview | 4128 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4129 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4168 | 17 | — | 0090-elements-2.js |
| resultOf | 4187 | 1 | — | 0090-elements-2.js |
| shownText | 4188 | 6 | — | 0090-elements-2.js |
| displayResult | 4194 | 7 | — | 0090-elements-2.js |
| typedAgain | 4205 | 5 | — | 0090-elements-2.js |
| copyResultText | 4210 | 5 | — | 0090-elements-2.js |
| latexOf | 4218 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4252 | 20 | — | 0090-elements-2.js |
| ungroupText | 4274 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4280 | 4 | — | 0090-elements-2.js |
| resultText | 4284 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4295 | 40 | — | 0090-elements-2.js |
| supText | 4348 | 1 | — | 0090-elements-2.js |
| topApprox | 4350 | 13 | — | 0090-elements-2.js |
| answerWords | 4366 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4374 | 1 | — | 0090-elements-2.js |
| solved | 4375 | 1 | — | 0090-elements-2.js |
| resultLines | 4384 | 7 | — | 0090-elements-2.js |
| hasUnits | 4392 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4400 | 7 | — | 0090-elements-2.js |
| numberNodes | 4410 | 41 | — | 0090-elements-2.js |
| plainInto | 4452 | 14 | — | 0090-elements-2.js |
| groupText | 4472 | 14 | — | 0090-elements-2.js |
| mathWords | 4490 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4554 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4585 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4622 | 13 | — | 0090-elements-2.js |
| showResult | 4636 | 9 | — | 0090-elements-2.js |
| nearFit | 4645 | 12 | — | 0090-elements-2.js |
| showOnly | 4657 | 20 | — | 0090-elements-2.js |
| showReply | 4677 | 1 | — | 0090-elements-2.js |
| fitLines | 4680 | 37 | — | 0090-elements-2.js |
| isMathWord | 4720 | 1 | — | 0090-elements-2.js |
| mathResult | 4723 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4938 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4939 | 6 | — | 0090-elements-2.js |
| argName | 5025 | 8 | — | 0090-elements-2.js |
| argNames | 5033 | 1 | — | 0090-elements-2.js |
| kindText | 5034 | 7 | — | 0090-elements-2.js |
| localMessage | 5043 | 16 | — | 0090-elements-2.js |
| sayable | 5067 | 1 | — | 0090-elements-2.js |
| POLE | 5068 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5069 | 1 | — | 0090-elements-2.js |
| typedCall | 5071 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5075 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5086 | 1 | — | 0100-giac-1.js |
| casKind | 5090 | 4 | — | 0100-giac-1.js |
| lateReply | 5094 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5096 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5109 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5110 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5120 | 7 | — | 0100-giac-1.js |
| casHint | 5128 | 13 | — | 0100-giac-1.js |
| casLoad | 5144 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5148 | 9 | — | 0100-giac-1.js |
| casFailText | 5159 | 1 | — | 0100-giac-1.js |
| casPlain | 5166 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5167 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5172 | 6 | — | 0100-giac-1.js |
| casChecks | 5181 | 1 | — | 0100-giac-1.js |
| casSame | 5182 | 1 | — | 0100-giac-1.js |
| casClose | 5182 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5183 | 1 | — | 0100-giac-1.js |
| casCheck | 5183 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5190 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5220 | 21 | — | 0100-giac-1.js |
| casAngled | 5246 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5252 | 16 | — | 0100-giac-1.js |
| casSigned | 5271 | 9 | — | 0100-giac-1.js |
| casTry | 5281 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5429 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5452 | 65 | — | 0100-giac-1.js |
| whyNone | 5518 | 6 | — | 0100-giac-1.js |
| topArgs | 5525 | 10 | — | 0100-giac-1.js |
| orderNote | 5537 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5540 | 1 | — | 0100-giac-1.js |
| engineForm | 5541 | 1 | — | 0100-giac-1.js |
| exactAgain | 5552 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5563 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5601 | 15 | — | 0100-giac-1.js |
| quantityName | 5616 | 1 | — | 0100-giac-1.js |
| dimText | 5618 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5630 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5640 | 11 | — | 0100-giac-1.js |
| targetOf | 5652 | 19 | — | 0100-giac-1.js |
| dimSum | 5672 | 1 | — | 0100-giac-1.js |
| powersOf | 5673 | 1 | — | 0100-giac-1.js |
| sourceOf | 5675 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5694 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5695 | 1 | — | 0100-giac-1.js |
| otherKind | 5696 | 1 | — | 0100-giac-1.js |
| nearKind | 5699 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5757 | 25 | — | 0100-giac-1.js |
| showPreview | 5790 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5800 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5801 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5802 | 39 | — | 0100-giac-1.js |
| inchHint | 5844 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5858 | 1 | — | 0100-giac-1.js |
| symbolNote | 5861 | 21 | — | 0100-giac-1.js |
| inNote | 5883 | 4 | — | 0100-giac-1.js |
| inchNote | 5887 | 10 | — | 0100-giac-1.js |
| cutMessage | 5898 | 6 | — | 0100-giac-1.js |
| STARTING | 5905 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5920 | 1 | — | 0100-giac-1.js |
| fieldStep | 5921 | 1 | — | 0100-giac-1.js |
| later | 5922 | 1 | — | 0100-giac-1.js |
| waits | 5923 | 1 | — | 0100-giac-1.js |
| commit | 5944 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5963 | 5 | — | 0100-giac-1.js |
| unanswered | 5970 | 7 | — | 0100-giac-1.js |
| exactCame | 5980 | 3 | — | 0100-giac-1.js |
| commitWork | 5983 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6268 | 1 | — | 0100-giac-1.js |
| keptStale | 6269 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6273 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6277 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6288 | 11 | — | 0100-giac-1.js |
| keepLine | 6299 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6340 | 20 | — | 0100-giac-1.js |
| releaseKept | 6362 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6395 | 1 | — | 0100-giac-1.js |
| keptCut | 6402 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6453 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6478 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6511 | 16 | — | 0100-giac-1.js |
| definitionKept | 6529 | 23 | — | 0100-giac-1.js |
| definitionMade | 6552 | 11 | — | 0100-giac-1.js |
| setInput | 6563 | 12 | — | 0100-giac-1.js |
| hasAns | 6581 | 1 | — | 0110-giac-2.js |
| ansResolved | 6582 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6603 | 7 | — | 0110-giac-2.js |
| announce | 6635 | 7 | — | 0110-giac-2.js |
| formBoxes | 6668 | 1 | — | 0110-giac-2.js |
| cfRow | 6670 | 1 | — | 0110-giac-2.js |
| cfCol | 6671 | 1 | — | 0110-giac-2.js |
| cfOp | 6672 | 1 | — | 0110-giac-2.js |
| cfBig | 6673 | 1 | — | 0110-giac-2.js |
| cfT | 6674 | 1 | — | 0110-giac-2.js |
| cfLbl | 6675 | 1 | — | 0110-giac-2.js |
| textWidth | 6775 | 1 | — | 0110-giac-2.js |
| cfTeX | 6777 | 1 | — | 0110-giac-2.js |
| renderTeX | 6778 | 4 | — | 0110-giac-2.js |
| scanBox | 6786 | 11 | — | 0110-giac-2.js |
| boxText | 6798 | 5 | — | 0110-giac-2.js |
| asUnknown | 6806 | 5 | — | 0110-giac-2.js |
| formUnknown | 6814 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6816 | 9 | — | 0110-giac-2.js |
| formVar | 6826 | 5 | — | 0110-giac-2.js |
| formValue | 6831 | 10 | — | 0110-giac-2.js |
| eqNames | 6842 | 4 | — | 0110-giac-2.js |
| countEq | 6846 | 1 | — | 0110-giac-2.js |
| formProblems | 6848 | 36 | — | 0110-giac-2.js |
| formMissing | 6885 | 9 | — | 0110-giac-2.js |
| openForm | 6895 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7018 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7080 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7104 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7154 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7158 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7193 | 7 | — | 0110-giac-2.js |
| showCellPos | 7200 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7205 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7234 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7244 | 1 | — | 0110-giac-2.js |
| buildEquations | 7245 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7279 | 2 | — | 0110-giac-2.js |
| removeEquation | 7281 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7292 | 6 | — | 0110-giac-2.js |
| eqSide | 7299 | 5 | — | 0110-giac-2.js |
| solveExpr | 7304 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7318 | 4 | — | 0110-giac-2.js |
| closeForm | 7322 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7334 | 4 | — | 0110-giac-2.js |
| focusBox | 7341 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7350 | 11 | — | 0110-giac-2.js |
| formEnter | 7364 | 17 | — | 0110-giac-2.js |
| formChanged | 7381 | 68 | — | 0110-giac-2.js |
| revealResult | 7453 | 14 | — | 0110-giac-2.js |
| formInsert | 7468 | 17 | — | 0110-giac-2.js |
| formCalculate | 7485 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7518 | 8 | — | 0110-giac-2.js |
| formRestore | 7526 | 8 | — | 0110-giac-2.js |
| formRemember | 7535 | 19 | — | 0110-giac-2.js |
| keepDraft | 7557 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7562 | 5 | — | 0110-giac-2.js |
| formStep | 7568 | 14 | — | 0110-giac-2.js |
| formClear | 7582 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7593 | 23 | — | 0110-giac-2.js |
| matrixCells | 7617 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7627 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7640 | 8 | — | 0110-giac-2.js |
| tableIn | 7657 | 18 | — | 0110-giac-2.js |
| splitRow | 7675 | 1 | — | 0110-giac-2.js |
| pasteValue | 7691 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7699 | 10 | — | 0110-giac-2.js |
| pastedValues | 7710 | 7 | — | 0110-giac-2.js |
| pastedCells | 7718 | 8 | — | 0110-giac-2.js |
| pasteText | 7728 | 6 | — | 0110-giac-2.js |
| clipApi | 7737 | 1 | — | 0110-giac-2.js |
| clipShow | 7740 | 4 | — | 0110-giac-2.js |
| clipLook | 7744 | 8 | — | 0110-giac-2.js |
| clipPaste | 7752 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7765 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7834 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7843 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7872 | 27 | — | 0110-giac-2.js |
| parseBlock | 7900 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7914 | 21 | — | 0110-giac-2.js |
| formPaste | 7935 | 28 | — | 0110-giac-2.js |
| splitTop | 7965 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7976 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8019 | 9 | — | 0110-giac-2.js |
| hasX | 8034 | 1 | — | 0110-giac-2.js |
| r6 | 8035 | 1 | — | 0110-giac-2.js |
| eqVars | 8036 | 4 | — | 0110-giac-2.js |
| formGraphable | 8040 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8060 | 12 | — | 0110-giac-2.js |
| around | 8072 | 1 | — | 0110-giac-2.js |
| pairText | 8074 | 1 | — | 0110-giac-2.js |
| formGraph | 8075 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8159 | 11 | — | 0120-giac-3.js |
| plotSystem | 8171 | 15 | — | 0120-giac-3.js |
| matrixRows | 8197 | 15 | — | 0120-giac-3.js |
| graphRoute | 8212 | 39 | — | 0120-giac-3.js |
| graphOf | 8251 | 23 | — | 0120-giac-3.js |
| graphLabel | 8275 | 2 | — | 0120-giac-3.js |
| plottable | 8282 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8291 | 1 | — | 0120-giac-3.js |
| beforeClose | 8293 | 4 | — | 0120-giac-3.js |
| selectBox | 8299 | 17 | — | 0120-giac-3.js |
| firstPart | 8318 | 1 | — | 0120-giac-3.js |
| referenceParts | 8332 | 1 | — | 0120-giac-3.js |
| referenceText | 8333 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8334 | 1 | — | 0120-giac-3.js |
| lineRefs | 8336 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8337 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8364 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8386 | 1 | — | 0120-giac-3.js |
| asValue | 8389 | 1 | — | 0120-giac-3.js |
| refsPut | 8391 | 23 | — | 0120-giac-3.js |
| putAns | 8420 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8431 | 1 | — | 0120-giac-3.js |
| isOwnName | 8442 | 1 | — | 0120-giac-3.js |
| ansApart | 8443 | 1 | — | 0120-giac-3.js |
| ansFixed | 8444 | 12 | — | 0120-giac-3.js |
| ansNot | 8456 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8470 | 1 | — | 0120-giac-3.js |
| hasConstant | 8503 | 4 | — | 0120-giac-3.js |
| rowValue | 8508 | 9 | — | 0120-giac-3.js |
| wrapValue | 8522 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8525 | 7 | — | 0120-giac-3.js |
| roundHowText | 8533 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8539 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8545 | 1 | — | 0120-giac-3.js |
| sureZeros | 8550 | 6 | — | 0120-giac-3.js |
| endsOf | 8557 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8561 | 1 | — | 0120-giac-3.js |
| farFrom | 8563 | 8 | — | 0120-giac-3.js |
| halfUlp | 8572 | 1 | — | 0120-giac-3.js |
| keptValue | 8580 | 11 | — | 0120-giac-3.js |
| applyUnc | 8593 | 1 | — | 0120-giac-3.js |
| settlePM | 8598 | 1 | — | 0120-giac-3.js |
| settleUnc | 8603 | 24 | — | 0120-giac-3.js |
| pmRight | 8644 | 1 | — | 0120-giac-3.js |
| lossKind | 8645 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8660 | 1 | — | 0120-giac-3.js |
| lossFound | 8664 | 18 | — | 0120-giac-3.js |
| settleLoss | 8684 | 35 | — | 0120-giac-3.js |
| lossPreview | 8721 | 6 | — | 0120-giac-3.js |
| decParts | 8729 | 1 | — | 0120-giac-3.js |
| sigDigits | 8731 | 1 | — | 0120-giac-3.js |
| roundSig | 8733 | 1 | — | 0120-giac-3.js |
| decAgree | 8735 | 1 | — | 0120-giac-3.js |
| curPrecision | 8737 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8741 | 1 | — | 0120-giac-3.js |
| ansBack | 8757 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8774 | 1 | — | 0120-giac-3.js |
| bigGet | 8780 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8783 | 1 | — | 0120-giac-3.js |
| bigTried | 8784 | 1 | — | 0120-giac-3.js |
| hpGet | 8785 | 1 | — | 0120-giac-3.js |
| selUnc | 8789 | 5 | — | 0120-giac-3.js |
| lineUsable | 8795 | 1 | — | 0120-giac-3.js |
| refApprox | 8797 | 7 | — | 0120-giac-3.js |
| refineRefs | 8808 | 36 | — | 0120-giac-3.js |
| askExact | 8854 | 8 | — | 0120-giac-3.js |
| askValue | 8862 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8878 | 23 | — | 0120-giac-3.js |
| knowSure | 8903 | 26 | — | 0120-giac-3.js |
| sureRefs | 8930 | 6 | — | 0120-giac-3.js |
| lineAgain | 8941 | 1 | — | 0120-giac-3.js |
| ungrouped | 8942 | 1 | — | 0120-giac-3.js |
| bigExact | 8943 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8984 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8996 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9002 | 4 | — | 0120-giac-3.js |
| insertResult | 9007 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9046 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9055 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9057 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9063 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9064 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9072 | 1 | — | 0120-giac-3.js |
| renderHistory | 9080 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9119 | 6 | — | 0120-giac-3.js |
| drawOlder | 9125 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9143 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9147 | 12 | — | 0120-giac-3.js |
| historyItem | 9160 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9223 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9249 | 16 | — | 0120-giac-3.js |
| oneItems | 9272 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9273 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9274 | 11 | — | 0120-giac-3.js |
| oneLines | 9285 | 14 | — | 0120-giac-3.js |
| edgeFade | 9301 | 6 | — | 0120-giac-3.js |
| fadeSel | 9311 | 1 | — | 0120-giac-3.js |
| fadesIn | 9312 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9325 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9338 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9369 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9421 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9422 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9430 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9465 | 1 | — | 0120-giac-3.js |
| historyMenu | 9466 | 93 | — | 0120-giac-3.js |
| functionOfX | 9561 | 8 | — | 0120-giac-3.js |
| outerParens | 9570 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9585 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9644 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9654 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9666 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9681 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9686 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9699 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9701 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9714 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9717 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9738 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9744 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9745 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9752 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9782 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9783 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9787 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9805 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9923 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9971 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10160 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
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
| startHistEdit | 11761 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11788 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11800 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11807 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11823 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11877 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11919 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11928 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11937 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11946 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11956 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11972 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11980 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11986 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12002 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12006 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12018 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12019 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12021 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12024 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12030 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12043 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12044 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12046 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12053 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12074 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12085 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12096 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12117 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12127 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12137 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12144 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12152 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12153 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12202 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12206 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12216 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12265 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12283 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12284 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12285 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12286 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12289 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12294 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12301 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12304 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12317 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12319 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12330 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12338 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12366 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12368 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12382 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12398 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12431 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12445 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12452 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12453 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12465 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12470 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12632 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12642 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12660 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12669 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12690 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12696 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12717 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12723 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12733 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12748 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12781 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12786 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12825 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12853 | 4 | — | 0150-a-line-of-the.js |
| layers | 12857 | 17 | — | 0150-a-line-of-the.js |
| panel | 12876 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12921 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12996 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13027 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13044 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13095 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13125 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13152 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13157 | 14 | — | 0160-examples.js |
| runStarter | 13171 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13181 | 1 | — | 0160-examples.js |
| useExample | 13323 | 4 | — | 0160-examples.js |
| openExamples | 13327 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13363 | 8 | — | 0170-catalogs.js |
| readCatalog | 13378 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13444 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13452 | 7 | — | 0170-catalogs.js |
| catName | 13500 | 1 | — | 0170-catalogs.js |
| openCatalog | 13670 | 67 | — | 0170-catalogs.js |
| localName | 13742 | 8 | — | 0170-catalogs.js |
| catalogRow | 13750 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13790 | 6 | — | 0170-catalogs.js |
| argSep | 13798 | 1 | — | 0170-catalogs.js |
| syntaxText | 13799 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13810 | 4 | — | 0170-catalogs.js |
| useItem | 13814 | 5 | — | 0170-catalogs.js |
| unitText | 13857 | 5 | — | 0170-catalogs.js |
| loadSugData | 13862 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13869 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13897 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13913 | 15 | — | 0170-catalogs.js |
| unitsIn | 13930 | 14 | — | 0170-catalogs.js |
| unitNote | 13944 | 1 | — | 0170-catalogs.js |
| conversionChips | 13984 | 13 | — | 0170-catalogs.js |
| nameChips | 13999 | 40 | — | 0170-catalogs.js |
| unitCategory | 14040 | 4 | — | 0170-catalogs.js |
| showSuggest | 14044 | 11 | — | 0170-catalogs.js |
| applySuggest | 14056 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14083 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14125 | 62 | — | 0170-catalogs.js |
| argContext | 14193 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14211 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14248 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14280 | 1 | — | 0180-plot.js |
| topParts | 14282 | 12 | — | 0180-plot.js |
| topEquals | 14295 | 9 | — | 0180-plot.js |
| polarText | 14305 | 1 | — | 0180-plot.js |
| lineItems | 14307 | 28 | — | 0180-plot.js |
| equal2dKey | 14339 | 1 | — | 0180-plot.js |
| equal2dFor | 14340 | 9 | — | 0180-plot.js |
| plotItems | 14349 | 7 | — | 0180-plot.js |
| itemDefines | 14359 | 1 | — | 0180-plot.js |
| boxKind | 14374 | 1 | — | 0180-plot.js |
| tRange | 14376 | 1 | — | 0180-plot.js |
| sampleCurve | 14378 | 28 | — | 0180-plot.js |
| marchCells | 14408 | 48 | — | 0180-plot.js |
| gridAxis | 14456 | 1 | — | 0180-plot.js |
| computeImplicit | 14458 | 50 | — | 0180-plot.js |
| implicitWindow | 14509 | 8 | — | 0180-plot.js |
| shownExpr | 14520 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14532 | 1 | — | 0190-sliders.js |
| fkLetters | 14535 | 4 | — | 0190-sliders.js |
| sliderLetters | 14539 | 10 | — | 0190-sliders.js |
| withSliders | 14550 | 4 | — | 0190-sliders.js |
| sliderOf | 14557 | 9 | — | 0190-sliders.js |
| sliderSet | 14566 | 5 | — | 0190-sliders.js |
| sliderValues | 14571 | 5 | — | 0190-sliders.js |
| sliderShown | 14576 | 1 | — | 0190-sliders.js |
| sliderBox | 14579 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14707 | 22 | — | 0190-sliders.js |
| sliderGif | 14731 | 39 | — | 0190-sliders.js |
| frameWithBand | 14771 | 12 | — | 0190-sliders.js |
| closedCurve | 14785 | 6 | — | 0190-sliders.js |
| selfCrossings | 14797 | 35 | — | 0190-sliders.js |
| crossesItself | 14832 | 40 | — | 0190-sliders.js |
| polarCover | 14881 | 42 | — | 0190-sliders.js |
| overlapShare | 14923 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14963 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14994 | 1 | — | 0190-sliders.js |
| curveValue | 14995 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15016 | 23 | — | 0190-sliders.js |
| computeCurves | 15039 | 12 | — | 0190-sliders.js |
| curvesBox | 15052 | 8 | — | 0190-sliders.js |
| drawCurves | 15060 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15080 | 10 | — | 0190-sliders.js |
| openPlot | 15090 | 213 | — | 0190-sliders.js |
| openPlotWith | 15311 | 30 | — | 0190-sliders.js |
| askEngine | 15346 | 4 | — | 0190-sliders.js |
| askNumber | 15355 | 4 | — | 0190-sliders.js |
| askText | 15361 | 1 | — | 0190-sliders.js |
| withoutC | 15365 | 8 | — | 0190-sliders.js |
| applyPending | 15374 | 45 | — | 0190-sliders.js |
| compute | 15419 | 98 | — | 0190-sliders.js |
| autoView | 15517 | 50 | — | 0190-sliders.js |
| ctlRoom | 15568 | 4 | — | 0190-sliders.js |
| withoutRoom | 15573 | 5 | — | 0190-sliders.js |
| gifRoom | 15579 | 5 | — | 0190-sliders.js |
| niceStep | 15584 | 6 | — | 0190-sliders.js |
| fmt | 15591 | 7 | — | 0190-sliders.js |
| gridValues | 15600 | 8 | — | 0190-sliders.js |
| viewOk | 15609 | 4 | — | 0190-sliders.js |
| draw | 15613 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15724 | 27 | — | 0190-sliders.js |
| shortValue | 15753 | 10 | — | 0190-sliders.js |
| zoom | 15763 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15794 | 134 | — | 0190-sliders.js |
| showPoint | 15928 | 22 | — | 0190-sliders.js |
| setItems | 15951 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15983 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16031 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16032 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16037 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16056 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16060 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16061 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16076 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16105 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16119 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16144 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16211 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16212 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16214 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16218 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16230 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16244 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16250 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16259 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16285 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16303 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16327 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16339 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16348 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16351 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16353 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16361 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16381 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16404 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16412 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16414 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16428 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16456 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16462 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16486 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16506 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16529 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16535 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16542 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16564 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16595 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16601 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16611 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16643 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16663 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16665 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16675 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16693 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16701 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16708 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16725 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16737 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16750 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16752 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16757 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16763 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16764 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16766 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16767 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16774 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16784 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16792 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16844 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16865 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16870 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16878 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16893 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16925 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16994 | 65 | — | 0230-area.js |
| syncAreaBox | 17060 | 8 | — | 0230-area.js |
| setAreaOpen | 17070 | 11 | — | 0230-area.js |
| revToggled | 17083 | 11 | — | 0230-area.js |
| revFailed | 17102 | 6 | — | 0230-area.js |
| revLit | 17108 | 1 | — | 0230-area.js |
| revTo3d | 17109 | 25 | — | 0230-area.js |
| revHint | 17136 | 13 | — | 0230-area.js |
| revReady | 17151 | 7 | — | 0230-area.js |
| buildShapes | 17162 | 27 | — | 0230-area.js |
| buildShapes2d | 17189 | 1 | — | 0230-area.js |
| drawShape2d | 17192 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17204 | 23 | — | 0230-area.js |
| areaG | 17227 | 1 | — | 0230-area.js |
| areaTyped | 17231 | 1 | — | 0230-area.js |
| areaPairChanged | 17232 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17304 | 16 | — | 0230-area.js |
| findCrossings | 17324 | 44 | — | 0230-area.js |
| crossingsOver | 17371 | 12 | — | 0230-area.js |
| short | 17384 | 1 | — | 0230-area.js |
| splitRoots | 17386 | 8 | — | 0230-area.js |
| computeArea | 17397 | 12 | — | 0230-area.js |
| areaNotDrawn | 17410 | 10 | — | 0230-area.js |
| areaKey | 17421 | 4 | — | 0230-area.js |
| showAreaMode | 17425 | 7 | — | 0230-area.js |
| setAreaMode | 17432 | 11 | — | 0230-area.js |
| revealArea | 17444 | 9 | — | 0230-area.js |
| computeAreaOnly | 17454 | 95 | — | 0230-area.js |
| seriesY | 17551 | 11 | — | 0230-area.js |
| drawArea | 17562 | 88 | — | 0230-area.js |
| fmtK | 17651 | 5 | — | 0230-area.js |
| revState | 17657 | 4 | — | 0230-area.js |
| revUndoable | 17661 | 12 | — | 0230-area.js |
| revRestore | 17673 | 7 | — | 0230-area.js |
| revOpen | 17681 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17700 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17701 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17703 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17708 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17720 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17723 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17736 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17751 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17800 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17807 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17814 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17825 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17848 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17869 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17883 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17893 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17897 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17952 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17954 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18100 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18127 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18218 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18364 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18396 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18409 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18425 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18426 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18428 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18440 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18453 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18460 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18464 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18475 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18681 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18698 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18864 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18882 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18885 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18909 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18929 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18936 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18961 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18974 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19040 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19153 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19188 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19201 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19231 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19253 | 1 | — | 0260-volume.js |
| shapeTo3d | 19255 | 7 | — | 0260-volume.js |
| buildVolume3d | 19262 | 146 | — | 0260-volume.js |
| volumeAuto | 19410 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19422 | 7 | — | 0260-volume.js |
| drawSphere | 19431 | 26 | — | 0260-volume.js |
| clearVolume | 19458 | 8 | — | 0260-volume.js |
| setVolumeShade | 19468 | 15 | — | 0260-volume.js |
| solidNow | 19491 | 7 | — | 0260-volume.js |
| showSolidValues | 19498 | 17 | — | 0260-volume.js |
| solidRefresh | 19516 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19521 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19528 | 30 | — | 0260-volume.js |
| volumeSetup | 19559 | 10 | — | 0260-volume.js |
| realRegion | 19579 | 10 | — | 0260-volume.js |
| findRealRegion | 19589 | 58 | — | 0260-volume.js |
| signChanges | 19648 | 9 | — | 0260-volume.js |
| polar | 19657 | 1 | — | 0260-volume.js |
| regionExpr | 19660 | 6 | — | 0260-volume.js |
| regionNumeric | 19668 | 10 | — | 0260-volume.js |
| regionDigits | 19679 | 1 | — | 0260-volume.js |
| regionExact | 19685 | 1 | — | 0260-volume.js |
| regionIntegral | 19688 | 8 | — | 0260-volume.js |
| aboutValue | 19697 | 1 | — | 0260-volume.js |
| computeVolume | 19700 | 32 | — | 0260-volume.js |
| encOffer | 19735 | 9 | — | 0260-volume.js |
| computeSurface | 19746 | 71 | — | 0260-volume.js |
| encD | 19840 | 1 | — | 0260-volume.js |
| encGrid | 19842 | 5 | — | 0260-volume.js |
| encParts | 19848 | 22 | — | 0260-volume.js |
| encEdge | 19872 | 14 | — | 0260-volume.js |
| nearSimples | 19887 | 12 | — | 0260-volume.js |
| nearSimple | 19899 | 1 | — | 0260-volume.js |
| shiftSq | 19901 | 1 | — | 0260-volume.js |
| encValues | 19903 | 1 | — | 0260-volume.js |
| encRound | 19905 | 39 | — | 0260-volume.js |
| encRect | 19946 | 33 | — | 0260-volume.js |
| encSum | 19981 | 28 | — | 0260-volume.js |
| encNumeric | 20011 | 6 | — | 0260-volume.js |
| encText | 20018 | 12 | — | 0260-volume.js |
| encExpr | 20032 | 13 | — | 0260-volume.js |
| encIntegral | 20047 | 20 | — | 0260-volume.js |
| encRegion | 20070 | 34 | — | 0260-volume.js |
| computeEnclosed | 20105 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20195 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20196 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20209 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20221 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20242 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20244 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20344 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20417 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20434 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20434 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20436 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20444 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20459 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20467 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20473 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20508 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20518 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20530 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20614 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20620 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20629 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20708 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20710 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20719 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20744 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20775 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20841 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20861 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20874 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20885 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20886 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20892 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20951 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20951 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20952 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20953 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20954 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20955 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20992 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21007 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21013 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21037 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21046 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21081 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21088 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21091 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21098 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21116 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21123 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21151 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21157 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21158 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21348 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21361 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21411 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21419 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21435 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21469 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21487 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21488 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21495 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21501 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21513 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21518 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21533 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21552 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21573 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21623 | 10 | — | 0290-3d-plot-1.js |
| labText | 21634 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21637 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21638 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21649 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21664 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21669 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21688 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21703 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21732 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21734 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21736 | 1 | — | 0290-3d-plot-1.js |
| digits | 21738 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21748 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21752 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21759 | 29 | — | 0290-3d-plot-1.js |
| digText | 21789 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21798 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21800 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21802 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21806 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21818 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21898 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21907 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21923 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21930 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22103 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22130 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22159 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22180 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22192 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22205 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22218 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22276 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22279 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22308 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22386 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22417 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22458 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22503 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22510 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22516 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22525 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22530 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22536 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22537 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22538 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22542 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22543 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22544 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22552 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22604 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22628 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22685 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22715 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22748 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22772 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22779 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22838 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22845 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23056 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23075 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23118 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23121 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23122 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23124 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23128 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23134 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23249 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23298 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23318 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23453 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23466 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23523 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23644 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23809 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23852 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24053 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24074 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24076 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24087 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24106 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24137 | 1 | — | 0310-3d-plot-3.js |
| pp | 24139 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24142 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24149 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24159 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24166 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24204 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24244 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24252 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24259 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24289 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24291 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24298 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24315 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24329 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24404 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24519 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24589 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24618 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24671 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24696 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24755 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24767 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25019 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25023 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25810 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25823 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25844 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25875 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26096 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26098 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26107 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26108 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26110 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26113 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26114 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26120 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26131 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26132 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26145 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26178 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26192 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26212 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26235 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26259 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26279 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26296 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26301 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26307 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26321 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26322 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26339 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26365 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26379 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26403 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26416 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26443 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26987 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26993 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26997 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26998 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26999 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27005 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27024 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27082 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27086 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27092 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27100 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27113 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27318 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27375 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27378 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27381 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27382 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27383 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27409 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27416 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27428 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27437 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27457 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27480 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27486 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27490 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27509 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27547 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27591 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27625 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27627 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27628 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27634 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27636 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27648 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27661 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27673 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27684 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27703 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27716 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27738 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27745 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27757 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27762 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27807 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27835 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27850 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27898 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28146 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28171 | 14 | — | 0380-user-definitions.js |
| noteNames | 28186 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28205 | 8 | — | 0380-user-definitions.js |
| noArgument | 28214 | 1 | — | 0380-user-definitions.js |
| savedForm | 28216 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28221 | 30 | — | 0380-user-definitions.js |
| renameDef | 28255 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28266 | 5 | — | 0380-user-definitions.js |
| defsNow | 28311 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28317 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28333 | 1 | — | 0380-user-definitions.js |
| openDefs | 28334 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28489 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28497 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28516 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28544 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28554 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28555 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28564 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28575 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28585 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28629 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28650 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28662 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28675 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28688 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28689 | 28 | — | 0400-history-search-selection.js |
| selKey | 28722 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28723 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28747 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28772 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28780 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28809 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28816 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28830 | 15 | — | 0400-history-search-selection.js |
| selMore | 28845 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28918 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28923 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28935 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28936 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28952 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28961 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28991 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29005 | 7 | — | 0410-memory-keys.js |
| showMemory | 29012 | 12 | — | 0410-memory-keys.js |
| memOp | 29030 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29050 | 1 | — | 0410-memory-keys.js |
| memRecall | 29059 | 3 | — | 0410-memory-keys.js |
| memAdd | 29064 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29134 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29149 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29166 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29171 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29188 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29198 | 5 | — | 0420-what-is-new.js |
| CARDS | 29205 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29213 | 5 | — | 0420-what-is-new.js |
| closeNews | 29220 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29221 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29265 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29288 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29289 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29292 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29303 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29305 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29333 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29339 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29347 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29352 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29361 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29411 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29413 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29429 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29439 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29449 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29457 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29459 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29480 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29502 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29520 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29529 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29546 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29549 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29555 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29564 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29574 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29585 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29610 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29614 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29621 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29642 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29643 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29657 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29663 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29669 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29684 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29788 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29795 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29823 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29829 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29838 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29845 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29852 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29858 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29863 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29868 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29869 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29870 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29879 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29884 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29895 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29902 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29926 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29929 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29946 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29977 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29987 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29992 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29995 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29998 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30002 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30013 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30032 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30254 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30271 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30273 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30281 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30285 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30292 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30301 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30308 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30315 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30338 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30339 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30343 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30355 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30369 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30431 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30464 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30551 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30568 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30573 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30579 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30617 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30619 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30621 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30624 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30631 | 1 | — | 0440-everyday-calculations.js |
| grown | 30634 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30636 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30716 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30718 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30758 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30765 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30767 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30770 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30770 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30772 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30774 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30777 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30781 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30781 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30783 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30784 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30785 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30789 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30807 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30811 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30870 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30880 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30890 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30988 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31062 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31111 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31188 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31232 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31242 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31302 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31309 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31311 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31331 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31333 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31335 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31338 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31339 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31385 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31400 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31404 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31410 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31416 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31463 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31479 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31481 | 5 | — | 0460-statistics-1.js |
| statNum | 31487 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31502 | 5 | — | 0460-statistics-1.js |
| statVal | 31511 | 4 | — | 0460-statistics-1.js |
| statPlain | 31523 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31534 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31546 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31558 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31571 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31578 | 4 | — | 0460-statistics-1.js |
| statMedian | 31588 | 1 | — | 0460-statistics-1.js |
| statSum | 31592 | 5 | — | 0460-statistics-1.js |
| statOne | 31598 | 17 | — | 0460-statistics-1.js |
| allSame | 31618 | 1 | — | 0460-statistics-1.js |
| statLine | 31621 | 17 | — | 0460-statistics-1.js |
| statR2 | 31640 | 10 | — | 0460-statistics-1.js |
| statModels | 31651 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31768 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31782 | 1 | — | 0460-statistics-1.js |
| notePut | 31783 | 1 | — | 0460-statistics-1.js |
| noteSum | 31784 | 1 | — | 0460-statistics-1.js |
| cellPut | 31787 | 1 | — | 0460-statistics-1.js |
| cellSum | 31788 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31789 | 21 | — | 0460-statistics-1.js |
| slipKey | 31838 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31840 | 155 | — | 0460-statistics-1.js |
| importDecode | 32012 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32030 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32051 | 7 | — | 0460-statistics-1.js |
| importParse | 32059 | 33 | — | 0460-statistics-1.js |
| importFailText | 32092 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32106 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32121 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32197 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32221 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32227 | 2 | — | 0460-statistics-1.js |
| noteWord | 32231 | 1 | — | 0460-statistics-1.js |
| noteUses | 32233 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32247 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32960 | 9 | — | 0470-statistics-2.js |
| DISTS | 32970 | 7 | — | 0470-statistics-2.js |
| distCheck | 32979 | 7 | — | 0470-statistics-2.js |
| distPdf | 32987 | 14 | — | 0470-statistics-2.js |
| distMoments | 33022 | 7 | — | 0470-statistics-2.js |
| distRange | 33029 | 8 | — | 0470-statistics-2.js |
| distExpr | 33043 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33058 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33078 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33121 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33149 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33165 | 8 | — | 0470-statistics-2.js |
| tickNum | 33173 | 1 | — | 0470-statistics-2.js |
| binStep | 33177 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33188 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33190 | 1 | — | 0470-statistics-2.js |
| statsNow | 33196 | 1 | — | 0470-statistics-2.js |
| statsWith | 33203 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33215 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33238 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33252 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34006 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34012 | 5 | — | 0470-statistics-2.js |
| unitKind | 34030 | 1 | — | 0470-statistics-2.js |
| convUnits | 34033 | 1 | — | 0470-statistics-2.js |
| unitShort | 34035 | 1 | — | 0470-statistics-2.js |
| unitName | 34037 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34039 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34040 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34042 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34044 | 4 | — | 0470-statistics-2.js |
| plainText | 34054 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34056 | 6 | — | 0470-statistics-2.js |
| currencySign | 34063 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34070 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34076 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34078 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34081 | 1 | — | 0470-statistics-2.js |
| unitParts | 34083 | 13 | — | 0470-statistics-2.js |
| unitWords | 34097 | 1 | — | 0470-statistics-2.js |
| unitFind | 34099 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34121 | 33 | — | 0470-statistics-2.js |
| openConverter | 34156 | 5 | — | 0470-statistics-2.js |
| convertPane | 34168 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34175 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34637 | 6 | — | 0480-tools-1.js |
| toolTexts | 34648 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34661 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34670 | 4 | — | 0480-tools-1.js |
| toolMoment | 34679 | 1 | — | 0480-tools-1.js |
| toolCopy | 34680 | 1 | — | 0480-tools-1.js |
| toolKeep | 34681 | 1 | — | 0480-tools-1.js |
| toolMemo | 34683 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34684 | 1 | — | 0480-tools-1.js |
| itApi | 34685 | 8 | — | 0480-tools-1.js |
| loadCAD | 34694 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34700 | 4 | — | 0480-tools-1.js |
| cadApi | 34704 | 12 | — | 0480-tools-1.js |
| openCAD | 34716 | 4 | — | 0480-tools-1.js |
| pickCad | 34722 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34747 | 8 | — | 0480-tools-1.js |
| cadArrived | 34755 | 26 | — | 0480-tools-1.js |
| loadAR | 34782 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34785 | 4 | — | 0480-tools-1.js |
| arApi | 34791 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34798 | 3 | — | 0480-tools-1.js |
| loadTech | 34804 | 4 | — | 0480-tools-1.js |
| jsonOf | 34808 | 1 | — | 0480-tools-1.js |
| techApi | 34809 | 23 | — | 0480-tools-1.js |
| openTech | 34832 | 3 | — | 0480-tools-1.js |
| openToolLine | 34836 | 1 | — | 0480-tools-1.js |
| itKindOf | 34841 | 17 | — | 0480-tools-1.js |
| itWork | 34858 | 4 | — | 0480-tools-1.js |
| itPreview | 34863 | 8 | — | 0480-tools-1.js |
| itCommit | 34872 | 13 | — | 0480-tools-1.js |
| updateItBand | 34888 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34904 | 3 | — | 0480-tools-1.js |
| useTool | 34907 | 12 | — | 0480-tools-1.js |
| toolRow | 34919 | 5 | — | 0480-tools-1.js |
| openTools | 34925 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34993 | 2 | — | 0480-tools-1.js |
| PV | 34996 | 23 | — | 0480-tools-1.js |
| PHYS | 35021 | 146 | — | 0480-tools-1.js |
| typedSig | 35169 | 8 | — | 0480-tools-1.js |
| sigRound | 35181 | 17 | — | 0480-tools-1.js |
| unitShow | 35199 | 1 | — | 0480-tools-1.js |
| supNum | 35200 | 1 | — | 0480-tools-1.js |
| unitDim | 35203 | 8 | — | 0480-tools-1.js |
| closedExpr | 35214 | 1 | — | 0480-tools-1.js |
| physValue | 35215 | 16 | — | 0480-tools-1.js |
| physParse | 35232 | 6 | — | 0480-tools-1.js |
| physAsk | 35251 | 1 | — | 0480-tools-1.js |
| physGate | 35253 | 21 | — | 0480-tools-1.js |
| physSolve | 35274 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35326 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35523 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35524 | 1 | — | 0480-tools-1.js |
| prRng | 35527 | 5 | — | 0480-tools-1.js |
| prGcd | 35532 | 1 | — | 0480-tools-1.js |
| prQ | 35533 | 1 | — | 0480-tools-1.js |
| prQtext | 35534 | 1 | — | 0480-tools-1.js |
| prPoly | 35537 | 9 | — | 0480-tools-1.js |
| prMake | 35547 | 75 | — | 0480-tools-1.js |
| prSteps | 35623 | 1 | — | 0480-tools-1.js |
| prAsk | 35624 | 6 | — | 0480-tools-1.js |
| prAnswer | 35631 | 8 | — | 0480-tools-1.js |
| prParts | 35640 | 7 | — | 0480-tools-1.js |
| prJudge | 35648 | 23 | — | 0480-tools-1.js |
| prHint | 35672 | 11 | — | 0480-tools-1.js |
| prRedo | 35683 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35684 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35685 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35689 | 2 | — | 0480-tools-1.js |
| prIsIT | 35691 | 1 | — | 0480-tools-1.js |
| prSub | 35692 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35693 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35694 | 76 | — | 0480-tools-1.js |
| prAskIT | 35770 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35796 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35808 | 18 | — | 0480-tools-1.js |
| prHintIT | 35827 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35855 | 32 | — | 0480-tools-1.js |
| itGoName | 36003 | 6 | — | 0490-tools-2.js |
| itGo | 36009 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36014 | 23 | — | 0490-tools-2.js |
| openITIndex | 36037 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36051 | 13 | — | 0490-tools-2.js |
| prPrint | 36064 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36074 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36184 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36268 | 1 | — | 0490-tools-2.js |
| cardOf | 36277 | 1 | — | 0490-tools-2.js |
| levelName | 36278 | 1 | — | 0490-tools-2.js |
| openLearn | 36279 | 31 | — | 0490-tools-2.js |
| cardGraph | 36311 | 37 | — | 0490-tools-2.js |
| cardExample | 36352 | 18 | — | 0490-tools-2.js |
| cardSection | 36370 | 1 | — | 0490-tools-2.js |
| symLearned | 36387 | 1 | — | 0490-tools-2.js |
| symDictInto | 36388 | 25 | — | 0490-tools-2.js |
| symExample | 36417 | 7 | — | 0490-tools-2.js |
| symSlider | 36425 | 28 | — | 0490-tools-2.js |
| openSymCard | 36454 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36481 | 33 | — | 0490-tools-2.js |
| openCard | 36515 | 35 | — | 0490-tools-2.js |
| autoArgs | 36551 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36552 | 27 | — | 0490-tools-2.js |
| keyWhere | 36583 | 8 | — | 0490-tools-2.js |
| howShown | 36591 | 1 | — | 0490-tools-2.js |
| howGo | 36592 | 1 | — | 0490-tools-2.js |
| howRow | 36593 | 9 | — | 0490-tools-2.js |
| cardForLine | 36603 | 24 | — | 0490-tools-2.js |
| cardKeys | 36628 | 1 | — | 0490-tools-2.js |
| cardHow | 36633 | 7 | — | 0490-tools-2.js |
| lsE | 36641 | 1 | — | 0490-tools-2.js |
| lsS | 36642 | 1 | — | 0490-tools-2.js |
| ownText | 36644 | 1 | — | 0490-tools-2.js |
| lessonFill | 36655 | 10 | — | 0490-tools-2.js |
| prHow | 36667 | 1 | — | 0490-tools-2.js |
| unitSheet | 36670 | 10 | — | 0490-tools-2.js |
| newestLine | 36683 | 1 | — | 0490-tools-2.js |
| openToolId | 36684 | 1 | — | 0490-tools-2.js |
| open3dTry | 36686 | 7 | — | 0490-tools-2.js |
| needLine | 36693 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36694 | 36 | — | 0490-tools-2.js |
| openAppCard | 36730 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36749 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36754 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36762 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36774 | 8 | — | 0500-lists.js |
| openLists | 36782 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36806 | 2 | — | 0510-result-actions.js |
| copyActs | 36808 | 1 | — | 0510-result-actions.js |
| valueSheet | 36809 | 6 | — | 0510-result-actions.js |
| resultSheet | 36823 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36836 | 7 | — | 0510-result-actions.js |
| keepResult | 36851 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36861 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37037 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37245 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37287 | 1 | — | 0520-settings.js |
| updateChips | 37288 | 12 | — | 0520-settings.js |
| fitBar | 37308 | 6 | — | 0520-settings.js |
| fitEntry | 37333 | 28 | — | 0520-settings.js |
| fieldInSight | 37363 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37373 | 10 | — | 0520-settings.js |
| precisionOther | 37384 | 6 | — | 0520-settings.js |
| cycle | 37390 | 7 | — | 0520-settings.js |
| quickNow | 37401 | 1 | — | 0520-settings.js |
| quickSheet | 37402 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37424 | 6 | — | 0520-settings.js |
| saveSettings | 37435 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37453 | 5 | — | 0530-about.js |
| shareApp | 37459 | 6 | — | 0530-about.js |
| sendFeedback | 37467 | 9 | — | 0530-about.js |
| openAbout | 37476 | 53 | — | 0530-about.js |
| loadLicenses | 37530 | 10 | — | 0530-about.js |
| openLicenses | 37540 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37569 | 1 | — | 0540-pro.js |
| proPrompt | 37575 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37612 | 5 | — | 0540-pro.js |
| openTerms | 37620 | 1 | — | 0540-pro.js |
| cautionLine | 37626 | 4 | — | 0540-pro.js |
| joinSentences | 37631 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37636 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37648 | 1 | — | 0540-pro.js |
| PRO_LINE | 37650 | 24 | — | 0540-pro.js |
| PRO_INFO | 37675 | 32 | — | 0540-pro.js |
| proFeatures | 37711 | 7 | — | 0540-pro.js |
| proIco | 37741 | 6 | — | 0540-pro.js |
| freeFeatures | 37748 | 6 | — | 0540-pro.js |
| openPro | 37754 | 7 | — | 0540-pro.js |
| proStrip | 37765 | 18 | — | 0540-pro.js |
| fillPro | 37783 | 78 | — | 0540-pro.js |
| buyPro | 37861 | 4 | — | 0540-pro.js |
| restorePro | 37865 | 5 | — | 0540-pro.js |
| proChanged | 37871 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37887 | 30 | — | 0550-export.js |
| plainNumber | 37922 | 4 | — | 0550-export.js |
| clearHistImport | 37934 | 4 | histImport | 0550-export.js |
| importHistory | 37938 | 6 | histImport | 0550-export.js |
| csvContext | 37959 | 6 | — | 0550-export.js |
| readContext | 37965 | 13 | — | 0550-export.js |
| mapSnapshot | 37978 | 1 | — | 0550-export.js |
| fitFormOk | 37983 | 1 | — | 0550-export.js |
| histArith | 37984 | 1 | — | 0550-export.js |
| histValueOk | 37985 | 1 | — | 0550-export.js |
| saysExact | 37988 | 1 | — | 0550-export.js |
| keptValueOk | 37989 | 1 | — | 0550-export.js |
| histDec | 37997 | 1 | — | 0550-export.js |
| histKindCell | 38005 | 1 | — | 0550-export.js |
| histValueCell | 38013 | 1 | — | 0550-export.js |
| histSolFits | 38016 | 9 | — | 0550-export.js |
| histValueFits | 38028 | 21 | — | 0550-export.js |
| histToolFromFile | 38053 | 15 | — | 0550-export.js |
| exprForm | 38072 | 1 | — | 0550-export.js |
| histKeyExpr | 38073 | 1 | — | 0550-export.js |
| histFromComma | 38075 | 7 | — | 0550-export.js |
| histFromFile | 38086 | 6 | — | 0550-export.js |
| histExprFromFile | 38095 | 4 | — | 0550-export.js |
| histMinute | 38101 | 1 | — | 0550-export.js |
| histFileSame | 38114 | 23 | — | 0550-export.js |
| histAnswerKey | 38140 | 6 | — | 0550-export.js |
| histSameLine | 38149 | 2 | — | 0550-export.js |
| renumberRead | 38155 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38170 | 6 | — | 0550-export.js |
| parseHistoryFile | 38177 | 98 | — | 0550-export.js |
| histCsvKey | 38300 | 1 | — | 0550-export.js |
| readHistoryFile | 38309 | 85 | histPinned | 0550-export.js |
| historyFileText | 38398 | 1 | — | 0550-export.js |
| exportHistory | 38401 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38425 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38430 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38438 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38448 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38454 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38463 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38481 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38511 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38534 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38546 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38557 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38595 | 7 | — | 0570-back-pause.js |
| resetKeys | 38606 | 5 | — | 0570-back-pause.js |
| resetSheet | 38611 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38636 | 12 | — | 0570-back-pause.js |
| undoReady | 38650 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38654 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38656 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38659 | 7 | — | 0570-back-pause.js |
| resetAll | 38666 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38696 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38705 | 23 | — | 0570-back-pause.js |
| defsOf | 38728 | 1 | — | 0570-back-pause.js |
| namesGone | 38730 | 10 | — | 0570-back-pause.js |
| putBackLater | 38743 | 7 | — | 0570-back-pause.js |
| lostSheet | 38752 | 10 | — | 0570-back-pause.js |
| resetUndo | 38762 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38823 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38832 | 4 | — | 0570-back-pause.js |
| plainObj | 38836 | 1 | — | 0570-back-pause.js |
| keptInner | 38838 | 1 | — | 0570-back-pause.js |
| nameOk | 38840 | 1 | — | 0570-back-pause.js |
| textOk | 38841 | 1 | — | 0570-back-pause.js |
| defVarOk | 38842 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38843 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38846 | 2 | — | 0570-back-pause.js |
| backupValue | 38849 | 57 | — | 0570-back-pause.js |
| backupCheck | 38909 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38958 | 4 | — | 0570-back-pause.js |
| utf8Size | 38983 | 10 | — | 0570-back-pause.js |
| megabytes | 38993 | 1 | — | 0570-back-pause.js |
| groupedInt | 38994 | 1 | — | 0570-back-pause.js |
| backupOver | 38996 | 35 | — | 0570-back-pause.js |
| backupData | 39032 | 24 | — | 0570-back-pause.js |
| backupExport | 39056 | 31 | — | 0570-back-pause.js |
| backupSaved | 39088 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39102 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39120 | 13 | — | 0570-back-pause.js |
| backupArrived | 39134 | 7 | — | 0570-back-pause.js |
| backupSheet | 39142 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39172 | 1 | — | 0570-back-pause.js |
| defineEach | 39174 | 13 | — | 0570-back-pause.js |
| backupApply | 39187 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39238 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39239 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39272 | 3 | — | 0580-boot.js |
| activeSkin | 39275 | 1 | — | 0580-boot.js |
| skinFace | 39277 | 6 | — | 0580-boot.js |
| openSettingAt | 39284 | 8 | — | 0580-boot.js |
| openThemes | 39293 | 5 | — | 0580-boot.js |
| closeSkinTip | 39303 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39304 | 21 | skinTip | 0580-boot.js |
| tellBars | 39328 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39338 | 7 | — | 0580-boot.js |
| addKeyHint | 39346 | 4 | — | 0580-boot.js |
| syncKeyHints | 39350 | 6 | — | 0580-boot.js |
| fitKeyHints | 39358 | 13 | — | 0580-boot.js |
| applyTheme | 39372 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39403 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39428 | 18 | — | 0580-boot.js |
| chooseLanguage | 39449 | 5 | — | 0580-boot.js |
| langAutoLabel | 39455 | 5 | — | 0580-boot.js |
| langAutoNote | 39460 | 1 | — | 0580-boot.js |
| setLanguage | 39461 | 27 | — | 0580-boot.js |
| laterScript | 39517 | 23 | — | 0580-boot.js |
| holdTaps | 39542 | 18 | — | 0580-boot.js |
| readKatex | 39561 | 19 | — | 0580-boot.js |
| wordsMoved | 39584 | 7 | — | 0580-boot.js |
| afterStart | 39591 | 1 | — | 0580-boot.js |
| boot | 39592 | 35 | — | 0580-boot.js |
| startEngine | 39629 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39631 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39678 | 7 | — | 0580-boot.js |
