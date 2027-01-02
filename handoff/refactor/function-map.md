# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,034、ページの関数の一番上の関数 1,840、共有の変数（let）120。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25090 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33483 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32478 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26531 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5945 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34408 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24834 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27996 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30224 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15114 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27204 | 209 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37340 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18540 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 23919 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9940 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21223 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35568 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22912 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21995 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18763 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12478 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23711 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32071 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28437 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19327 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35259 | 146 | tools | 0480-tools-1.js |
| revShells | 18019 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18283 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5243 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15834 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12648 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2877 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1921 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1742 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11681 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1928 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2438 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28618 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9067 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28757 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32350 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1925 | 63 | 2 | keepLine, releaseKept |
| histSel | 1902 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1930 | 8 | 2 | liveCell, liveCellOff |
| page | 2206 | 8 | 2 | setPage, settingsChanged |
| sugData | 13845 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1904 | 5 | 2 | memAdd, memOp |
| backupTip | 39557 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1902 | 4 | 2 | closeNews, showNews |
| fromBand | 1931 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5867 | 4 | 2 | commit, commitWork |
| stopping | 5867 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39622 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1930 | 2 | 2 | liveCell, liveCellOff |
| refitT | 932 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1018 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3687 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5867 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13160 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13845 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38240 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38862 | 1 | 2 | fileSaved, saveText |
| S | 981 | 80 | 1 | openSettings |
| NF | 1050 | 46 | 1 | applyNumFmt |
| commaMode | 1050 | 32 | 1 | applyNumFmt |
| engineReady | 3687 | 13 | 1 | tryEngine |
| ansNos | 1760 | 10 | 1 | setAnsNos |
| PRO | 1300 | 6 | 1 | proChanged |
| dualKeys | 2438 | 6 | 1 | applyDualKeys |
| rpnKeys | 2393 | 5 | 1 | buildKeypad |
| digitsSeen | 29633 | 4 | 1 | digitsMark |
| histQuery | 1902 | 3 | 1 | closeHistSearch |
| histReveal | 1934 | 3 | 1 | revealHistLine |
| histTouching | 1944 | 3 | 1 | histTouchEnd |
| pinch | 2055 | 3 | 1 | bindPinch |
| engineName | 37752 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2552 | 2 | 1 | progBand |
| rpnEl | 2752 | 2 | 1 | rpnPaint |
| previewTimer | 3687 | 2 | 1 | exprChanged |
| busyTimer | 5867 | 2 | 1 | commitWork |
| flashTimer | 6238 | 2 | 1 | flashRecorded |
| iRad | 16249 | 2 | 1 | computeCurveSolid |
| engineError | 37752 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 932 | 1 | 1 | applyTextSize |
| tapRef | 1928 | 1 | 1 | insertResult |
| liveRes | 1929 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| placeToast | 355 | 7 | — | 0020-helpers.js |
| toast | 366 | 11 | toastAt, toastTimer | 0020-helpers.js |
| heldNote | 399 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 404 | 7 | toastTimer | 0020-helpers.js |
| copyText | 413 | 4 | — | 0020-helpers.js |
| openUrl | 417 | 4 | — | 0020-helpers.js |
| manualLang | 431 | 1 | — | 0020-helpers.js |
| manualUrl | 432 | 1 | — | 0020-helpers.js |
| manualPdf | 433 | 1 | — | 0020-helpers.js |
| loadManual | 434 | 11 | — | 0020-helpers.js |
| openManualWeb | 446 | 4 | — | 0020-helpers.js |
| openManual | 451 | 13 | — | 0020-helpers.js |
| toolNorm | 466 | 1 | — | 0020-helpers.js |
| renderManual | 467 | 35 | — | 0020-helpers.js |
| manualGo | 502 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 560 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 615 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 910 | 1 | — | 0040-settings.js |
| clampText | 911 | 1 | — | 0040-settings.js |
| textFactor | 912 | 1 | — | 0040-settings.js |
| textScale | 913 | 1 | — | 0040-settings.js |
| histScale | 914 | 1 | — | 0040-settings.js |
| wrapMode | 922 | 1 | — | 0040-settings.js |
| wrapChars | 923 | 1 | — | 0040-settings.js |
| applyWrap | 924 | 5 | — | 0040-settings.js |
| applyTextSize | 933 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 949 | 5 | refitT | 0040-settings.js |
| setTextFactor | 956 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1032 | 4 | — | 0050-number-format.js |
| localeFormat | 1039 | 11 | — | 0050-number-format.js |
| groupLike | 1057 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1072 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1114 | 14 | — | 0050-number-format.js |
| isDigit | 1128 | 1 | — | 0050-number-format.js |
| dotInComma | 1130 | 1 | — | 0050-number-format.js |
| ungroupDots | 1136 | 5 | — | 0050-number-format.js |
| unApart | 1144 | 1 | — | 0050-number-format.js |
| toInternal | 1145 | 12 | — | 0050-number-format.js |
| basedPoint | 1158 | 1 | — | 0050-number-format.js |
| toDisplay | 1163 | 1 | — | 0050-number-format.js |
| answerDisplay | 1165 | 1 | — | 0050-number-format.js |
| withSigns | 1166 | 7 | — | 0050-number-format.js |
| displayed | 1173 | 8 | — | 0050-number-format.js |
| mathSource | 1198 | 13 | — | 0050-number-format.js |
| commaMath | 1212 | 17 | — | 0050-number-format.js |
| decSign | 1230 | 1 | — | 0050-number-format.js |
| digitSpaces | 1233 | 1 | — | 0050-number-format.js |
| barsProblem | 1237 | 5 | — | 0050-number-format.js |
| givenExpr | 1244 | 4 | — | 0050-number-format.js |
| formatProblem | 1249 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1301 | 8 | — | 0060-pro.js |
| proOffered | 1309 | 1 | — | 0060-pro.js |
| hasPro | 1310 | 1 | — | 0060-pro.js |
| proGate | 1381 | 6 | — | 0060-pro.js |
| maxPrecision | 1387 | 1 | — | 0060-pro.js |
| try3dLeft | 1397 | 4 | — | 0060-pro.js |
| can3d | 1401 | 1 | — | 0060-pro.js |
| may3d | 1403 | 1 | — | 0060-pro.js |
| open3dOk | 1405 | 6 | — | 0060-pro.js |
| startTry3d | 1411 | 6 | — | 0060-pro.js |
| endTry3d | 1418 | 7 | — | 0060-pro.js |
| showTry3d | 1425 | 1 | — | 0060-pro.js |
| trycadLeft | 1430 | 1 | — | 0060-pro.js |
| trycadMark | 1434 | 1 | — | 0060-pro.js |
| trycadWasOn | 1435 | 1 | — | 0060-pro.js |
| cadOk | 1436 | 12 | — | 0060-pro.js |
| endTrycad | 1448 | 6 | — | 0060-pro.js |
| left3d | 1456 | 6 | — | 0060-pro.js |
| reviewApi | 1486 | 4 | — | 0060-pro.js |
| reviewRec | 1490 | 1 | — | 0060-pro.js |
| installTime | 1498 | 6 | — | 0060-pro.js |
| reviewWhy | 1505 | 22 | — | 0060-pro.js |
| reviewMoment | 1528 | 6 | — | 0060-pro.js |
| askReview | 1534 | 6 | — | 0060-pro.js |
| reviewNote | 1540 | 1 | — | 0060-pro.js |
| noteUse | 1546 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1551 | 9 | — | 0060-pro.js |
| reviewDone | 1561 | 7 | — | 0060-pro.js |
| decimalsOnly | 1575 | 1 | — | 0060-pro.js |
| withFraction | 1577 | 1 | — | 0060-pro.js |
| optsFor | 1578 | 4 | — | 0060-pro.js |
| addNotes | 1585 | 4 | — | 0060-pro.js |
| exactBeside | 1592 | 4 | — | 0060-pro.js |
| plainerForms | 1596 | 19 | — | 0060-pro.js |
| engineOpts | 1615 | 7 | — | 0060-pro.js |
| timeLimit | 1647 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1665 | 14 | — | 0070-history.js |
| histLineCheck | 1707 | 16 | — | 0070-history.js |
| validAnsNo | 1723 | 1 | — | 0070-history.js |
| histNoOf | 1741 | 1 | — | 0070-history.js |
| numberLines | 1744 | 6 | histNo | 0070-history.js |
| ansSkip | 1759 | 1 | — | 0070-history.js |
| setAnsNos | 1768 | 4 | ansNos | 0070-history.js |
| ansOf | 1774 | 13 | — | 0070-history.js |
| ansFollowHistory | 1789 | 9 | — | 0070-history.js |
| ansOfNow | 1799 | 7 | — | 0070-history.js |
| keepAsAns | 1808 | 15 | — | 0070-history.js |
| ansAgain | 1823 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1846 | 6 | — | 0070-history.js |
| ansNowAt | 1853 | 6 | — | 0070-history.js |
| toAsk | 1874 | 1 | — | 0070-history.js |
| askUses | 1875 | 16 | — | 0070-history.js |
| saveHistoryNow | 1892 | 1 | — | 0070-history.js |
| trimHistory | 1895 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1954 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1960 | 1 | — | 0080-elements-1.js |
| histUser | 1961 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1962 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1988 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2029 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2035 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2056 | 1 | — | 0080-elements-1.js |
| pinchApply | 2059 | 9 | — | 0080-elements-1.js |
| freezeLong | 2072 | 9 | — | 0080-elements-1.js |
| thawLong | 2081 | 1 | — | 0080-elements-1.js |
| bindPinch | 2082 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2192 | 1 | — | 0080-elements-1.js |
| makeKey | 2231 | 49 | — | 0080-elements-1.js |
| bindPress | 2283 | 25 | — | 0080-elements-1.js |
| openVarPop | 2311 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2324 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2330 | 1 | — | 0080-elements-1.js |
| symPage | 2334 | 23 | — | 0080-elements-1.js |
| symFindKey | 2359 | 1 | — | 0080-elements-1.js |
| openSymFind | 2360 | 14 | — | 0080-elements-1.js |
| symFields | 2376 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2394 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2440 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2463 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2464 | 12 | — | 0080-elements-1.js |
| setPage | 2476 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2489 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2502 | 9 | — | 0080-elements-1.js |
| progOn | 2522 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2523 | 4 | — | 0080-elements-1.js |
| progType | 2528 | 7 | — | 0080-elements-1.js |
| progInt | 2536 | 5 | — | 0080-elements-1.js |
| progParts | 2541 | 11 | — | 0080-elements-1.js |
| progBand | 2553 | 10 | progEl | 0080-elements-1.js |
| progSave | 2563 | 1 | — | 0080-elements-1.js |
| rpnClean | 2579 | 10 | — | 0080-elements-1.js |
| rpnItem | 2590 | 8 | — | 0080-elements-1.js |
| rpnLine | 2599 | 1 | — | 0080-elements-1.js |
| rpnFill | 2601 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2608 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2615 | 1 | — | 0080-elements-1.js |
| rpnSave | 2617 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2618 | 1 | — | 0080-elements-1.js |
| rpnKey | 2622 | 7 | — | 0080-elements-1.js |
| rpnArg | 2632 | 14 | — | 0080-elements-1.js |
| rpnWork | 2649 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2659 | 1 | — | 0080-elements-1.js |
| rpnTake | 2660 | 16 | — | 0080-elements-1.js |
| rpnOp | 2676 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2701 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2712 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2723 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2729 | 7 | — | 0080-elements-1.js |
| rpnShown | 2740 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2753 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2782 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2785 | 6 | — | 0080-elements-1.js |
| progRefresh | 2792 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2797 | 37 | — | 0080-elements-1.js |
| stepArrow | 2837 | 1 | — | 0080-elements-1.js |
| setExpr | 2869 | 5 | — | 0080-elements-1.js |
| nfOpts | 2878 | 1 | — | 0080-elements-1.js |
| tgt | 2882 | 1 | — | 0080-elements-1.js |
| boxed | 2882 | 1 | — | 0080-elements-1.js |
| targetChanged | 2885 | 1 | — | 0080-elements-1.js |
| boxSelected | 2887 | 1 | — | 0080-elements-1.js |
| stepOver | 2889 | 1 | — | 0080-elements-1.js |
| insert | 2890 | 41 | — | 0080-elements-1.js |
| naturalKey | 2936 | 17 | — | 0080-elements-1.js |
| naturalMove | 2955 | 11 | — | 0080-elements-1.js |
| mlOn | 2974 | 1 | — | 0080-elements-1.js |
| mlSetup | 2984 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3015 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3017 | 1 | — | 0080-elements-1.js |
| mlFromField | 3021 | 23 | — | 0080-elements-1.js |
| mlPlain | 3044 | 5 | — | 0080-elements-1.js |
| mlChanged | 3051 | 9 | — | 0080-elements-1.js |
| mlText | 3060 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3061 | 2 | — | 0080-elements-1.js |
| mlWords | 3064 | 5 | — | 0080-elements-1.js |
| mlInsert | 3070 | 15 | — | 0080-elements-1.js |
| mlAction | 3086 | 8 | — | 0080-elements-1.js |
| action | 3094 | 90 | — | 0080-elements-1.js |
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
| treeProblem | 3784 | 30 | — | 0090-elements-2.js |
| isOpen | 3815 | 1 | — | 0090-elements-2.js |
| updateMathView | 3819 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3852 | 9 | — | 0090-elements-2.js |
| mathMarks | 3864 | 9 | — | 0090-elements-2.js |
| naturalSource | 3879 | 8 | — | 0090-elements-2.js |
| revealAt | 3887 | 10 | — | 0090-elements-2.js |
| revealIn | 3898 | 5 | — | 0090-elements-2.js |
| inputNotes | 3949 | 72 | — | 0090-elements-2.js |
| withNotes | 4023 | 10 | — | 0090-elements-2.js |
| previewFor | 4035 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4060 | 9 | — | 0090-elements-2.js |
| previewRefs | 4072 | 9 | — | 0090-elements-2.js |
| stopPreview | 4083 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4084 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4123 | 17 | — | 0090-elements-2.js |
| resultOf | 4142 | 1 | — | 0090-elements-2.js |
| shownText | 4143 | 6 | — | 0090-elements-2.js |
| displayResult | 4149 | 7 | — | 0090-elements-2.js |
| typedAgain | 4160 | 5 | — | 0090-elements-2.js |
| copyResultText | 4165 | 5 | — | 0090-elements-2.js |
| latexOf | 4173 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4207 | 20 | — | 0090-elements-2.js |
| ungroupText | 4229 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4235 | 4 | — | 0090-elements-2.js |
| resultText | 4239 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4250 | 40 | — | 0090-elements-2.js |
| supText | 4303 | 1 | — | 0090-elements-2.js |
| topApprox | 4305 | 13 | — | 0090-elements-2.js |
| answerWords | 4321 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4329 | 1 | — | 0090-elements-2.js |
| solved | 4330 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4333 | 1 | — | 0090-elements-2.js |
| resultLines | 4343 | 7 | — | 0090-elements-2.js |
| hasUnits | 4351 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4359 | 7 | — | 0090-elements-2.js |
| numberNodes | 4369 | 41 | — | 0090-elements-2.js |
| plainInto | 4411 | 14 | — | 0090-elements-2.js |
| groupText | 4431 | 14 | — | 0090-elements-2.js |
| mathWords | 4449 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4513 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4544 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4581 | 13 | — | 0090-elements-2.js |
| showResult | 4595 | 9 | — | 0090-elements-2.js |
| nearFit | 4604 | 12 | — | 0090-elements-2.js |
| showOnly | 4616 | 20 | — | 0090-elements-2.js |
| showReply | 4636 | 1 | — | 0090-elements-2.js |
| fitLines | 4639 | 37 | — | 0090-elements-2.js |
| isMathWord | 4679 | 1 | — | 0090-elements-2.js |
| mathResult | 4682 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4897 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4898 | 6 | — | 0090-elements-2.js |
| argName | 4984 | 8 | — | 0090-elements-2.js |
| argNames | 4992 | 1 | — | 0090-elements-2.js |
| kindText | 4993 | 7 | — | 0090-elements-2.js |
| lineMessage | 5003 | 1 | — | 0090-elements-2.js |
| localMessage | 5004 | 1 | — | 0090-elements-2.js |
| engineMessage | 5005 | 16 | — | 0090-elements-2.js |
| sayable | 5029 | 1 | — | 0090-elements-2.js |
| POLE | 5030 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5031 | 1 | — | 0090-elements-2.js |
| typedCall | 5033 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5037 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5048 | 1 | — | 0100-giac-1.js |
| casKind | 5052 | 4 | — | 0100-giac-1.js |
| lateReply | 5056 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5058 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5071 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5072 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5082 | 7 | — | 0100-giac-1.js |
| casHint | 5090 | 13 | — | 0100-giac-1.js |
| casLoad | 5106 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5110 | 9 | — | 0100-giac-1.js |
| casFailText | 5121 | 1 | — | 0100-giac-1.js |
| casPlain | 5128 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5129 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5134 | 6 | — | 0100-giac-1.js |
| casChecks | 5143 | 1 | — | 0100-giac-1.js |
| casSame | 5144 | 1 | — | 0100-giac-1.js |
| casClose | 5144 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5145 | 1 | — | 0100-giac-1.js |
| casCheck | 5145 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5152 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5182 | 21 | — | 0100-giac-1.js |
| casAngled | 5208 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5214 | 16 | — | 0100-giac-1.js |
| casSigned | 5233 | 9 | — | 0100-giac-1.js |
| casTry | 5243 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5391 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5414 | 65 | — | 0100-giac-1.js |
| whyNone | 5480 | 6 | — | 0100-giac-1.js |
| topArgs | 5487 | 10 | — | 0100-giac-1.js |
| orderNote | 5499 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5502 | 1 | — | 0100-giac-1.js |
| engineForm | 5503 | 1 | — | 0100-giac-1.js |
| exactAgain | 5514 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5525 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5563 | 15 | — | 0100-giac-1.js |
| quantityName | 5578 | 1 | — | 0100-giac-1.js |
| dimText | 5580 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5592 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5602 | 11 | — | 0100-giac-1.js |
| targetOf | 5614 | 19 | — | 0100-giac-1.js |
| dimSum | 5634 | 1 | — | 0100-giac-1.js |
| powersOf | 5635 | 1 | — | 0100-giac-1.js |
| sourceOf | 5637 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5656 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5657 | 1 | — | 0100-giac-1.js |
| otherKind | 5658 | 1 | — | 0100-giac-1.js |
| nearKind | 5661 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5719 | 25 | — | 0100-giac-1.js |
| showPreview | 5752 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5762 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5763 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5764 | 39 | — | 0100-giac-1.js |
| inchHint | 5806 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5820 | 1 | — | 0100-giac-1.js |
| symbolNote | 5823 | 21 | — | 0100-giac-1.js |
| inNote | 5845 | 4 | — | 0100-giac-1.js |
| inchNote | 5849 | 10 | — | 0100-giac-1.js |
| cutMessage | 5860 | 6 | — | 0100-giac-1.js |
| STARTING | 5867 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5882 | 1 | — | 0100-giac-1.js |
| fieldStep | 5883 | 1 | — | 0100-giac-1.js |
| later | 5884 | 1 | — | 0100-giac-1.js |
| waits | 5885 | 1 | — | 0100-giac-1.js |
| commit | 5906 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5925 | 5 | — | 0100-giac-1.js |
| unanswered | 5932 | 7 | — | 0100-giac-1.js |
| exactCame | 5942 | 3 | — | 0100-giac-1.js |
| commitWork | 5945 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6230 | 1 | — | 0100-giac-1.js |
| keptStale | 6231 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6235 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6239 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6250 | 11 | — | 0100-giac-1.js |
| keepLine | 6261 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6302 | 20 | — | 0100-giac-1.js |
| releaseKept | 6324 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6357 | 1 | — | 0100-giac-1.js |
| keptCut | 6364 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6415 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6440 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6473 | 16 | — | 0100-giac-1.js |
| definitionKept | 6491 | 23 | — | 0100-giac-1.js |
| definitionMade | 6514 | 11 | — | 0100-giac-1.js |
| setInput | 6525 | 13 | — | 0100-giac-1.js |
| hasAns | 6544 | 1 | — | 0110-giac-2.js |
| ansResolved | 6545 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6566 | 7 | — | 0110-giac-2.js |
| announce | 6598 | 7 | — | 0110-giac-2.js |
| formBoxes | 6631 | 1 | — | 0110-giac-2.js |
| cfRow | 6633 | 1 | — | 0110-giac-2.js |
| cfCol | 6634 | 1 | — | 0110-giac-2.js |
| cfOp | 6635 | 1 | — | 0110-giac-2.js |
| cfBig | 6636 | 1 | — | 0110-giac-2.js |
| cfT | 6637 | 1 | — | 0110-giac-2.js |
| cfLbl | 6638 | 1 | — | 0110-giac-2.js |
| textWidth | 6738 | 1 | — | 0110-giac-2.js |
| cfTeX | 6740 | 1 | — | 0110-giac-2.js |
| renderTeX | 6741 | 4 | — | 0110-giac-2.js |
| scanBox | 6749 | 11 | — | 0110-giac-2.js |
| boxText | 6761 | 5 | — | 0110-giac-2.js |
| asUnknown | 6769 | 5 | — | 0110-giac-2.js |
| formUnknown | 6777 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6779 | 9 | — | 0110-giac-2.js |
| formVar | 6789 | 5 | — | 0110-giac-2.js |
| formValue | 6794 | 10 | — | 0110-giac-2.js |
| eqNames | 6805 | 4 | — | 0110-giac-2.js |
| countEq | 6809 | 1 | — | 0110-giac-2.js |
| formProblems | 6811 | 36 | — | 0110-giac-2.js |
| formMissing | 6848 | 9 | — | 0110-giac-2.js |
| openForm | 6858 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6981 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7043 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7067 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7117 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7121 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7156 | 7 | — | 0110-giac-2.js |
| showCellPos | 7163 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7168 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7197 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7207 | 1 | — | 0110-giac-2.js |
| buildEquations | 7208 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7242 | 2 | — | 0110-giac-2.js |
| removeEquation | 7244 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7255 | 6 | — | 0110-giac-2.js |
| eqSide | 7262 | 5 | — | 0110-giac-2.js |
| solveExpr | 7267 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7281 | 4 | — | 0110-giac-2.js |
| closeForm | 7285 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7297 | 4 | — | 0110-giac-2.js |
| focusBox | 7304 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7313 | 11 | — | 0110-giac-2.js |
| formEnter | 7327 | 17 | — | 0110-giac-2.js |
| formChanged | 7344 | 68 | — | 0110-giac-2.js |
| revealResult | 7416 | 14 | — | 0110-giac-2.js |
| formInsert | 7431 | 16 | — | 0110-giac-2.js |
| formCalculate | 7447 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7480 | 8 | — | 0110-giac-2.js |
| formRestore | 7488 | 8 | — | 0110-giac-2.js |
| formRemember | 7497 | 19 | — | 0110-giac-2.js |
| keepDraft | 7519 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7524 | 5 | — | 0110-giac-2.js |
| formStep | 7530 | 14 | — | 0110-giac-2.js |
| formClear | 7544 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7555 | 23 | — | 0110-giac-2.js |
| matrixCells | 7579 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7589 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7602 | 8 | — | 0110-giac-2.js |
| tableIn | 7619 | 18 | — | 0110-giac-2.js |
| splitRow | 7637 | 1 | — | 0110-giac-2.js |
| pasteValue | 7653 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7661 | 10 | — | 0110-giac-2.js |
| pastedValues | 7672 | 7 | — | 0110-giac-2.js |
| pastedCells | 7680 | 8 | — | 0110-giac-2.js |
| pasteText | 7690 | 6 | — | 0110-giac-2.js |
| clipApi | 7699 | 1 | — | 0110-giac-2.js |
| clipShow | 7702 | 4 | — | 0110-giac-2.js |
| clipLook | 7706 | 8 | — | 0110-giac-2.js |
| clipPaste | 7714 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7727 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7796 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7805 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7834 | 27 | — | 0110-giac-2.js |
| parseBlock | 7862 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7876 | 21 | — | 0110-giac-2.js |
| formPaste | 7897 | 28 | — | 0110-giac-2.js |
| splitTop | 7927 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7938 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7981 | 9 | — | 0110-giac-2.js |
| hasX | 7996 | 1 | — | 0110-giac-2.js |
| r6 | 7997 | 1 | — | 0110-giac-2.js |
| eqVars | 7998 | 4 | — | 0110-giac-2.js |
| formGraphable | 8002 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8022 | 12 | — | 0110-giac-2.js |
| around | 8034 | 1 | — | 0110-giac-2.js |
| pairText | 8036 | 1 | — | 0110-giac-2.js |
| formGraph | 8037 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8121 | 11 | — | 0120-giac-3.js |
| plotSystem | 8133 | 15 | — | 0120-giac-3.js |
| matrixRows | 8159 | 15 | — | 0120-giac-3.js |
| graphRoute | 8174 | 39 | — | 0120-giac-3.js |
| graphOf | 8213 | 23 | — | 0120-giac-3.js |
| graphLabel | 8237 | 2 | — | 0120-giac-3.js |
| plottable | 8244 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8256 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8273 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8280 | 1 | — | 0120-giac-3.js |
| beforeClose | 8282 | 4 | — | 0120-giac-3.js |
| selectBox | 8288 | 17 | — | 0120-giac-3.js |
| firstPart | 8307 | 1 | — | 0120-giac-3.js |
| referenceParts | 8321 | 1 | — | 0120-giac-3.js |
| referenceText | 8322 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8323 | 1 | — | 0120-giac-3.js |
| lineRefs | 8325 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8326 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8353 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8375 | 1 | — | 0120-giac-3.js |
| asValue | 8378 | 1 | — | 0120-giac-3.js |
| refsPut | 8380 | 23 | — | 0120-giac-3.js |
| putAns | 8409 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8420 | 1 | — | 0120-giac-3.js |
| isOwnName | 8431 | 1 | — | 0120-giac-3.js |
| ansApart | 8432 | 1 | — | 0120-giac-3.js |
| ansFixed | 8433 | 12 | — | 0120-giac-3.js |
| ansNot | 8445 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8459 | 1 | — | 0120-giac-3.js |
| hasConstant | 8492 | 4 | — | 0120-giac-3.js |
| rowValue | 8497 | 9 | — | 0120-giac-3.js |
| wrapValue | 8511 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8514 | 7 | — | 0120-giac-3.js |
| roundHowText | 8522 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8528 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8534 | 1 | — | 0120-giac-3.js |
| sureZeros | 8539 | 6 | — | 0120-giac-3.js |
| endsOf | 8546 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8550 | 1 | — | 0120-giac-3.js |
| farFrom | 8552 | 8 | — | 0120-giac-3.js |
| halfUlp | 8561 | 1 | — | 0120-giac-3.js |
| keptValue | 8569 | 11 | — | 0120-giac-3.js |
| applyUnc | 8582 | 1 | — | 0120-giac-3.js |
| settlePM | 8587 | 1 | — | 0120-giac-3.js |
| settleUnc | 8592 | 24 | — | 0120-giac-3.js |
| pmRight | 8633 | 1 | — | 0120-giac-3.js |
| lossKind | 8634 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8649 | 1 | — | 0120-giac-3.js |
| lossFound | 8653 | 18 | — | 0120-giac-3.js |
| settleLoss | 8673 | 35 | — | 0120-giac-3.js |
| lossPreview | 8710 | 6 | — | 0120-giac-3.js |
| decParts | 8718 | 1 | — | 0120-giac-3.js |
| sigDigits | 8720 | 1 | — | 0120-giac-3.js |
| roundSig | 8722 | 1 | — | 0120-giac-3.js |
| decAgree | 8724 | 1 | — | 0120-giac-3.js |
| curPrecision | 8726 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8730 | 1 | — | 0120-giac-3.js |
| ansBack | 8746 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8763 | 1 | — | 0120-giac-3.js |
| bigGet | 8769 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8772 | 1 | — | 0120-giac-3.js |
| bigTried | 8773 | 1 | — | 0120-giac-3.js |
| hpGet | 8774 | 1 | — | 0120-giac-3.js |
| selUnc | 8778 | 5 | — | 0120-giac-3.js |
| lineUsable | 8784 | 1 | — | 0120-giac-3.js |
| refApprox | 8786 | 7 | — | 0120-giac-3.js |
| refineRefs | 8797 | 36 | — | 0120-giac-3.js |
| askExact | 8843 | 8 | — | 0120-giac-3.js |
| askValue | 8851 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8867 | 23 | — | 0120-giac-3.js |
| knowSure | 8892 | 26 | — | 0120-giac-3.js |
| sureRefs | 8919 | 6 | — | 0120-giac-3.js |
| lineAgain | 8930 | 1 | — | 0120-giac-3.js |
| ungrouped | 8931 | 1 | — | 0120-giac-3.js |
| bigExact | 8932 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8973 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8985 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8991 | 4 | — | 0120-giac-3.js |
| insertResult | 8996 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9034 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9043 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9045 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9051 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9052 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9060 | 1 | — | 0120-giac-3.js |
| renderHistory | 9068 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9107 | 6 | — | 0120-giac-3.js |
| drawOlder | 9113 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9130 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9134 | 12 | — | 0120-giac-3.js |
| seenExpr | 9147 | 1 | — | 0120-giac-3.js |
| historyItem | 9149 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9214 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9240 | 16 | — | 0120-giac-3.js |
| oneItems | 9263 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9264 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9265 | 11 | — | 0120-giac-3.js |
| oneLines | 9276 | 19 | — | 0120-giac-3.js |
| edgeFade | 9297 | 6 | — | 0120-giac-3.js |
| fadeSel | 9307 | 1 | — | 0120-giac-3.js |
| fadesIn | 9308 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9321 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9334 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9368 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9390 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9391 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9399 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9434 | 1 | — | 0120-giac-3.js |
| historyMenu | 9435 | 93 | — | 0120-giac-3.js |
| functionOfX | 9530 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9539 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9554 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9613 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9623 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9635 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9650 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9655 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9668 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9670 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9683 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9686 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9707 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9713 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9714 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9721 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9751 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9752 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9756 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9774 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9892 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9940 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10129 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10192 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10227 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10248 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11362 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11376 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11379 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11385 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11386 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11403 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11407 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11408 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11420 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11430 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11492 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11532 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11665 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11702 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11709 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11710 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11722 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11723 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11724 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11725 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11731 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11760 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11772 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11781 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11797 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11851 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11892 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11901 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11910 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11919 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11929 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11945 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11953 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11959 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11975 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11979 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11991 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11992 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11994 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11997 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12003 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12019 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12020 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12022 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12029 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12050 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12061 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12072 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12095 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12105 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12115 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12122 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12130 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12131 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12180 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12184 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12196 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12250 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12262 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12280 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12281 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12282 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12282 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12282 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12286 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12297 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12298 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12304 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12321 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12328 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12339 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12347 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12375 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12377 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12391 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12406 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12439 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12453 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12460 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12461 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12473 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12478 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12640 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12650 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12668 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12677 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12698 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12704 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12725 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12731 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12741 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12756 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12789 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12794 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12833 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12861 | 4 | — | 0150-a-line-of-the.js |
| layers | 12865 | 18 | — | 0150-a-line-of-the.js |
| panel | 12885 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12930 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13005 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13036 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13053 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13104 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13134 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13161 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13166 | 14 | — | 0160-examples.js |
| runStarter | 13180 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13190 | 1 | — | 0160-examples.js |
| useExample | 13332 | 4 | — | 0160-examples.js |
| openExamples | 13336 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13372 | 8 | — | 0170-catalogs.js |
| readCatalog | 13389 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13458 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13466 | 7 | — | 0170-catalogs.js |
| catName | 13514 | 1 | — | 0170-catalogs.js |
| openCatalog | 13684 | 67 | — | 0170-catalogs.js |
| localName | 13756 | 8 | — | 0170-catalogs.js |
| catalogRow | 13764 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13805 | 6 | — | 0170-catalogs.js |
| argSep | 13813 | 1 | — | 0170-catalogs.js |
| syntaxText | 13814 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13825 | 4 | — | 0170-catalogs.js |
| useItem | 13829 | 5 | — | 0170-catalogs.js |
| unitText | 13872 | 5 | — | 0170-catalogs.js |
| loadSugData | 13877 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13884 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13912 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13928 | 15 | — | 0170-catalogs.js |
| unitsIn | 13945 | 14 | — | 0170-catalogs.js |
| unitNote | 13959 | 1 | — | 0170-catalogs.js |
| conversionChips | 13999 | 13 | — | 0170-catalogs.js |
| nameChips | 14014 | 40 | — | 0170-catalogs.js |
| ownChips | 14055 | 7 | — | 0170-catalogs.js |
| unitCategory | 14063 | 4 | — | 0170-catalogs.js |
| showSuggest | 14067 | 11 | — | 0170-catalogs.js |
| applySuggest | 14079 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14105 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14147 | 62 | — | 0170-catalogs.js |
| argContext | 14215 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14233 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14270 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14304 | 1 | — | 0180-plot.js |
| topParts | 14306 | 12 | — | 0180-plot.js |
| topEquals | 14319 | 9 | — | 0180-plot.js |
| polarText | 14329 | 1 | — | 0180-plot.js |
| lineItems | 14331 | 28 | — | 0180-plot.js |
| equal2dKey | 14363 | 1 | — | 0180-plot.js |
| equal2dFor | 14364 | 9 | — | 0180-plot.js |
| plotItems | 14373 | 7 | — | 0180-plot.js |
| itemDefines | 14383 | 1 | — | 0180-plot.js |
| boxKind | 14398 | 1 | — | 0180-plot.js |
| tRange | 14400 | 1 | — | 0180-plot.js |
| sampleCurve | 14402 | 28 | — | 0180-plot.js |
| marchCells | 14432 | 48 | — | 0180-plot.js |
| gridAxis | 14480 | 1 | — | 0180-plot.js |
| computeImplicit | 14482 | 50 | — | 0180-plot.js |
| implicitWindow | 14533 | 8 | — | 0180-plot.js |
| shownExpr | 14544 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14556 | 1 | — | 0190-sliders.js |
| fkLetters | 14559 | 4 | — | 0190-sliders.js |
| sliderLetters | 14563 | 10 | — | 0190-sliders.js |
| withSliders | 14574 | 4 | — | 0190-sliders.js |
| sliderOf | 14581 | 9 | — | 0190-sliders.js |
| sliderSet | 14590 | 5 | — | 0190-sliders.js |
| sliderValues | 14595 | 5 | — | 0190-sliders.js |
| sliderShown | 14600 | 1 | — | 0190-sliders.js |
| sliderBox | 14603 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14731 | 22 | — | 0190-sliders.js |
| sliderGif | 14755 | 39 | — | 0190-sliders.js |
| frameWithBand | 14795 | 12 | — | 0190-sliders.js |
| closedCurve | 14809 | 6 | — | 0190-sliders.js |
| selfCrossings | 14821 | 35 | — | 0190-sliders.js |
| crossesItself | 14856 | 40 | — | 0190-sliders.js |
| polarCover | 14905 | 42 | — | 0190-sliders.js |
| overlapShare | 14947 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14987 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15018 | 1 | — | 0190-sliders.js |
| curveValue | 15019 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15040 | 23 | — | 0190-sliders.js |
| computeCurves | 15063 | 12 | — | 0190-sliders.js |
| curvesBox | 15076 | 8 | — | 0190-sliders.js |
| drawCurves | 15084 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15104 | 10 | — | 0190-sliders.js |
| openPlot | 15114 | 213 | — | 0190-sliders.js |
| openPlotWith | 15335 | 30 | — | 0190-sliders.js |
| askEngine | 15370 | 4 | — | 0190-sliders.js |
| askNumber | 15379 | 4 | — | 0190-sliders.js |
| askText | 15385 | 1 | — | 0190-sliders.js |
| withoutC | 15389 | 8 | — | 0190-sliders.js |
| applyPending | 15398 | 45 | — | 0190-sliders.js |
| compute | 15457 | 100 | — | 0190-sliders.js |
| autoView | 15557 | 50 | — | 0190-sliders.js |
| ctlRoom | 15608 | 4 | — | 0190-sliders.js |
| withoutRoom | 15613 | 5 | — | 0190-sliders.js |
| gifRoom | 15619 | 5 | — | 0190-sliders.js |
| niceStep | 15624 | 6 | — | 0190-sliders.js |
| fmt | 15631 | 7 | — | 0190-sliders.js |
| gridValues | 15640 | 8 | — | 0190-sliders.js |
| viewOk | 15649 | 4 | — | 0190-sliders.js |
| draw | 15653 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15764 | 27 | — | 0190-sliders.js |
| shortValue | 15793 | 10 | — | 0190-sliders.js |
| zoom | 15803 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15834 | 134 | — | 0190-sliders.js |
| showPoint | 15968 | 22 | — | 0190-sliders.js |
| setItems | 15991 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16023 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16071 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16072 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16077 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16096 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16100 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16101 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16116 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16145 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16159 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16184 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16247 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16259 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16271 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16285 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16291 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16300 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16326 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16344 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16368 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16380 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16402 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16422 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16445 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16455 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16469 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16497 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16503 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16527 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16547 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16570 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16576 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16584 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16606 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16637 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16643 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16653 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16685 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16705 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16707 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16717 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16735 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16743 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16752 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16782 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16794 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16807 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16809 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16814 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16821 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16823 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16824 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16831 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16841 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16849 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16901 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16922 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16927 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16935 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16950 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16982 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17051 | 65 | — | 0230-area.js |
| syncAreaBox | 17117 | 8 | — | 0230-area.js |
| setAreaOpen | 17127 | 11 | — | 0230-area.js |
| revToggled | 17140 | 11 | — | 0230-area.js |
| revFailed | 17159 | 6 | — | 0230-area.js |
| revLit | 17165 | 1 | — | 0230-area.js |
| revTo3d | 17166 | 25 | — | 0230-area.js |
| revHint | 17193 | 13 | — | 0230-area.js |
| revReady | 17208 | 7 | — | 0230-area.js |
| buildShapes | 17219 | 27 | — | 0230-area.js |
| buildShapes2d | 17246 | 1 | — | 0230-area.js |
| drawShape2d | 17249 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17261 | 23 | — | 0230-area.js |
| areaG | 17284 | 1 | — | 0230-area.js |
| areaTyped | 17288 | 1 | — | 0230-area.js |
| areaPairChanged | 17289 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17361 | 16 | — | 0230-area.js |
| findCrossings | 17381 | 52 | — | 0230-area.js |
| crossingsOver | 17436 | 12 | — | 0230-area.js |
| short | 17449 | 1 | — | 0230-area.js |
| splitRoots | 17451 | 8 | — | 0230-area.js |
| computeArea | 17462 | 12 | — | 0230-area.js |
| areaNotDrawn | 17475 | 10 | — | 0230-area.js |
| areaKey | 17486 | 4 | — | 0230-area.js |
| showAreaMode | 17490 | 7 | — | 0230-area.js |
| setAreaMode | 17497 | 11 | — | 0230-area.js |
| revealArea | 17509 | 9 | — | 0230-area.js |
| computeAreaOnly | 17519 | 95 | — | 0230-area.js |
| seriesY | 17616 | 11 | — | 0230-area.js |
| drawArea | 17627 | 88 | — | 0230-area.js |
| fmtK | 17716 | 5 | — | 0230-area.js |
| revState | 17722 | 4 | — | 0230-area.js |
| revUndoable | 17726 | 12 | — | 0230-area.js |
| revRestore | 17738 | 7 | — | 0230-area.js |
| revOpen | 17746 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17766 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17768 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17773 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17785 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17788 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17801 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17816 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17865 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17872 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17879 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17890 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17913 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17934 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17948 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17958 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17962 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18017 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18019 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18165 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18192 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18283 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18429 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18461 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18474 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18490 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18491 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18493 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18505 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18518 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18525 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18529 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18540 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18746 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18763 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18929 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18947 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18950 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18974 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18994 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19001 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19026 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19039 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19105 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19218 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19253 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19266 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19296 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19318 | 1 | — | 0260-volume.js |
| shapeTo3d | 19320 | 7 | — | 0260-volume.js |
| buildVolume3d | 19327 | 146 | — | 0260-volume.js |
| volumeAuto | 19475 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19487 | 7 | — | 0260-volume.js |
| drawSphere | 19496 | 26 | — | 0260-volume.js |
| clearVolume | 19523 | 8 | — | 0260-volume.js |
| setVolumeShade | 19533 | 15 | — | 0260-volume.js |
| solidNow | 19556 | 7 | — | 0260-volume.js |
| showSolidValues | 19563 | 17 | — | 0260-volume.js |
| solidRefresh | 19581 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19586 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19593 | 30 | — | 0260-volume.js |
| volumeSetup | 19624 | 10 | — | 0260-volume.js |
| realRegion | 19644 | 10 | — | 0260-volume.js |
| findRealRegion | 19654 | 58 | — | 0260-volume.js |
| signChanges | 19713 | 9 | — | 0260-volume.js |
| polar | 19722 | 1 | — | 0260-volume.js |
| regionExpr | 19725 | 6 | — | 0260-volume.js |
| regionNumeric | 19733 | 10 | — | 0260-volume.js |
| regionDigits | 19744 | 1 | — | 0260-volume.js |
| regionExact | 19750 | 1 | — | 0260-volume.js |
| regionIntegral | 19753 | 8 | — | 0260-volume.js |
| aboutValue | 19762 | 1 | — | 0260-volume.js |
| computeVolume | 19765 | 32 | — | 0260-volume.js |
| encOffer | 19800 | 9 | — | 0260-volume.js |
| computeSurface | 19811 | 71 | — | 0260-volume.js |
| encD | 19905 | 1 | — | 0260-volume.js |
| encGrid | 19907 | 5 | — | 0260-volume.js |
| encParts | 19913 | 22 | — | 0260-volume.js |
| encEdge | 19937 | 14 | — | 0260-volume.js |
| nearSimples | 19952 | 12 | — | 0260-volume.js |
| nearSimple | 19964 | 1 | — | 0260-volume.js |
| shiftSq | 19966 | 1 | — | 0260-volume.js |
| encValues | 19968 | 1 | — | 0260-volume.js |
| encRound | 19970 | 39 | — | 0260-volume.js |
| encRect | 20011 | 33 | — | 0260-volume.js |
| encSum | 20046 | 28 | — | 0260-volume.js |
| encNumeric | 20076 | 6 | — | 0260-volume.js |
| encText | 20083 | 12 | — | 0260-volume.js |
| encExpr | 20097 | 13 | — | 0260-volume.js |
| encIntegral | 20112 | 20 | — | 0260-volume.js |
| encRegion | 20135 | 34 | — | 0260-volume.js |
| computeEnclosed | 20170 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20260 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20261 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20274 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20286 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20307 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20309 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20409 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20482 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20501 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20509 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20524 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20532 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20538 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20573 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20583 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20595 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20679 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20685 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20694 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20775 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20784 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20809 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20840 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20906 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20926 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20939 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20951 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21020 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21057 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21071 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21072 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21078 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21102 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21111 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21146 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21153 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21156 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21163 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21181 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21188 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21216 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21222 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21223 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21413 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21426 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21476 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21484 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21500 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21534 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21552 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21553 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21560 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21566 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21578 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21583 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21598 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21617 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21638 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21688 | 10 | — | 0290-3d-plot-1.js |
| labText | 21699 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21702 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21703 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21714 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21729 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21734 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21753 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21768 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21797 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21799 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21801 | 1 | — | 0290-3d-plot-1.js |
| digits | 21803 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21813 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21817 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21824 | 29 | — | 0290-3d-plot-1.js |
| digText | 21854 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21863 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21865 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21867 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21871 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21883 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21963 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21972 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21988 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21995 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22170 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22197 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22226 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22247 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22259 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22272 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22285 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22343 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22346 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22375 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22453 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22484 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22525 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22570 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22577 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22583 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22592 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22597 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22603 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22604 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22605 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22609 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22610 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22611 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22619 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22671 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22695 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22752 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22782 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22815 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22839 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22846 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22905 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22912 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23123 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23142 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23185 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23188 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23189 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23191 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23195 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23201 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23316 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23365 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23385 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23520 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23533 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23590 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23711 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23876 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23919 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24120 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24141 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24143 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24154 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24173 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24204 | 1 | — | 0310-3d-plot-3.js |
| pp | 24206 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24209 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24216 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24226 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24233 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24271 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24311 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24319 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24326 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24356 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24358 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24365 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24382 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24396 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24471 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24586 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24656 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24685 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24738 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24763 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24822 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24834 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25086 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25090 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25877 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25890 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25911 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25942 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26165 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26174 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26179 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26187 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26188 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26194 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26205 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26206 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26219 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26252 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26266 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26286 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26308 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26331 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26351 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26368 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26373 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26379 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26393 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26394 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26419 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26445 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26459 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26484 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26494 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26504 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26531 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27078 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27084 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27088 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27089 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27090 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27096 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27115 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27173 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27177 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27183 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27191 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27204 | 209 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27416 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27473 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27476 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27479 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27480 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27481 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27507 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27514 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27526 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27535 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27555 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27578 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27584 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27588 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27607 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27645 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27689 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27723 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27725 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27726 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27732 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27734 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27746 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27759 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27771 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27782 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27801 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27814 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27836 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27843 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27855 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27860 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27905 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27933 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27948 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27996 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28244 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28269 | 14 | — | 0380-user-definitions.js |
| noteNames | 28284 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28303 | 8 | — | 0380-user-definitions.js |
| noArgument | 28312 | 1 | — | 0380-user-definitions.js |
| savedForm | 28314 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28319 | 30 | — | 0380-user-definitions.js |
| renameDef | 28353 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28364 | 5 | — | 0380-user-definitions.js |
| defsNow | 28414 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28420 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28436 | 1 | — | 0380-user-definitions.js |
| openDefs | 28437 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28592 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28600 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28619 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28654 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28665 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28666 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28678 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28685 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28694 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28698 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28746 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28758 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28779 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28791 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28804 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28817 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28818 | 31 | — | 0400-history-search-selection.js |
| selKey | 28854 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28855 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28879 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28904 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28912 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28941 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28948 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28962 | 15 | — | 0400-history-search-selection.js |
| putSum | 28978 | 35 | — | 0400-history-search-selection.js |
| selMore | 29013 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29051 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29056 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29068 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29069 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29085 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29094 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29131 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29145 | 7 | — | 0410-memory-keys.js |
| showMemory | 29152 | 12 | — | 0410-memory-keys.js |
| memOp | 29170 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29190 | 1 | — | 0410-memory-keys.js |
| memRecall | 29199 | 3 | — | 0410-memory-keys.js |
| memAdd | 29204 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29278 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29283 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29298 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29316 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29331 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29348 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29353 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29370 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29380 | 5 | — | 0420-what-is-new.js |
| CARDS | 29387 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29398 | 5 | — | 0420-what-is-new.js |
| closeNews | 29405 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29406 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29450 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29473 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29474 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29477 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29488 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29490 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29518 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29524 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29532 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29537 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29546 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29596 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29598 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29614 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29624 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29634 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29642 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29644 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29665 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29687 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29705 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29714 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29731 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29734 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29740 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29749 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29759 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29770 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29795 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29799 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29806 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29827 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29828 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29842 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29848 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29854 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29869 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29973 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29980 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30008 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30014 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30023 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30030 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30037 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30043 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30048 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30053 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30054 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30055 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30064 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30069 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30080 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30087 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30111 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30114 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30128 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30129 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30138 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30169 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30179 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30184 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30187 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30190 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30194 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30205 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30224 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30465 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30482 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30484 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30492 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30496 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30503 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30512 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30519 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30526 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30549 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30550 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30554 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30566 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30580 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30642 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30675 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30762 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30779 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30784 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30790 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30828 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30830 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30832 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30835 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30842 | 1 | — | 0440-everyday-calculations.js |
| grown | 30845 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30847 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30927 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30929 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30969 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30976 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30978 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30979 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31000 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31017 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31022 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31081 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31093 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31103 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31201 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31275 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31326 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31403 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31447 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31457 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31519 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31526 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31528 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31548 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31549 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31550 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31552 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31555 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31556 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31602 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31617 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31621 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31627 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31633 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31680 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31696 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31698 | 5 | — | 0460-statistics-1.js |
| statNum | 31704 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31719 | 5 | — | 0460-statistics-1.js |
| statVal | 31728 | 4 | — | 0460-statistics-1.js |
| statPlain | 31740 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31751 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31763 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31775 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31788 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31795 | 4 | — | 0460-statistics-1.js |
| statMedian | 31805 | 1 | — | 0460-statistics-1.js |
| statSum | 31809 | 5 | — | 0460-statistics-1.js |
| statDevs | 31816 | 4 | — | 0460-statistics-1.js |
| statOne | 31821 | 17 | — | 0460-statistics-1.js |
| allSame | 31841 | 1 | — | 0460-statistics-1.js |
| statLine | 31844 | 17 | — | 0460-statistics-1.js |
| statR2 | 31864 | 9 | — | 0460-statistics-1.js |
| statModels | 31874 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31999 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32013 | 1 | — | 0460-statistics-1.js |
| notePut | 32014 | 1 | — | 0460-statistics-1.js |
| noteSum | 32015 | 1 | — | 0460-statistics-1.js |
| cellPut | 32018 | 1 | — | 0460-statistics-1.js |
| cellSum | 32019 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32020 | 21 | — | 0460-statistics-1.js |
| slipKey | 32069 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32071 | 155 | — | 0460-statistics-1.js |
| importDecode | 32243 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32261 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32282 | 7 | — | 0460-statistics-1.js |
| importParse | 32290 | 33 | — | 0460-statistics-1.js |
| importFailText | 32323 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32337 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32352 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32428 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32452 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32458 | 2 | — | 0460-statistics-1.js |
| noteWord | 32462 | 1 | — | 0460-statistics-1.js |
| noteUses | 32464 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32478 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33191 | 9 | — | 0470-statistics-2.js |
| DISTS | 33201 | 7 | — | 0470-statistics-2.js |
| distCheck | 33210 | 7 | — | 0470-statistics-2.js |
| distPdf | 33218 | 14 | — | 0470-statistics-2.js |
| distMoments | 33253 | 7 | — | 0470-statistics-2.js |
| distRange | 33260 | 8 | — | 0470-statistics-2.js |
| distExpr | 33274 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33289 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33309 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33352 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33380 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33396 | 8 | — | 0470-statistics-2.js |
| tickNum | 33404 | 1 | — | 0470-statistics-2.js |
| binStep | 33408 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33419 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33421 | 1 | — | 0470-statistics-2.js |
| statsNow | 33427 | 1 | — | 0470-statistics-2.js |
| statsWith | 33434 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33446 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33469 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33483 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34239 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34245 | 5 | — | 0470-statistics-2.js |
| unitKind | 34263 | 1 | — | 0470-statistics-2.js |
| convUnits | 34266 | 1 | — | 0470-statistics-2.js |
| unitShort | 34268 | 1 | — | 0470-statistics-2.js |
| unitName | 34270 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34272 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34273 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34275 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34277 | 4 | — | 0470-statistics-2.js |
| plainText | 34287 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34289 | 6 | — | 0470-statistics-2.js |
| currencySign | 34296 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34303 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34309 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34311 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34314 | 1 | — | 0470-statistics-2.js |
| unitParts | 34316 | 13 | — | 0470-statistics-2.js |
| unitWords | 34330 | 1 | — | 0470-statistics-2.js |
| unitFind | 34332 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34354 | 33 | — | 0470-statistics-2.js |
| openConverter | 34389 | 5 | — | 0470-statistics-2.js |
| convertPane | 34401 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34408 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34872 | 7 | — | 0480-tools-1.js |
| toolTexts | 34884 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34897 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34906 | 4 | — | 0480-tools-1.js |
| toolMoment | 34915 | 1 | — | 0480-tools-1.js |
| toolCopy | 34916 | 1 | — | 0480-tools-1.js |
| toolKeep | 34917 | 1 | — | 0480-tools-1.js |
| toolMemo | 34919 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34920 | 1 | — | 0480-tools-1.js |
| itApi | 34921 | 8 | — | 0480-tools-1.js |
| loadCAD | 34930 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34936 | 4 | — | 0480-tools-1.js |
| cadApi | 34940 | 12 | — | 0480-tools-1.js |
| openCAD | 34952 | 4 | — | 0480-tools-1.js |
| pickCad | 34958 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34983 | 8 | — | 0480-tools-1.js |
| cadArrived | 34991 | 26 | — | 0480-tools-1.js |
| loadAR | 35018 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35021 | 4 | — | 0480-tools-1.js |
| arApi | 35027 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35034 | 3 | — | 0480-tools-1.js |
| loadTech | 35040 | 4 | — | 0480-tools-1.js |
| jsonOf | 35044 | 1 | — | 0480-tools-1.js |
| techApi | 35045 | 23 | — | 0480-tools-1.js |
| openTech | 35068 | 3 | — | 0480-tools-1.js |
| openToolLine | 35072 | 1 | — | 0480-tools-1.js |
| itKindOf | 35077 | 17 | — | 0480-tools-1.js |
| itWork | 35094 | 4 | — | 0480-tools-1.js |
| itPreview | 35099 | 8 | — | 0480-tools-1.js |
| itCommit | 35108 | 13 | — | 0480-tools-1.js |
| updateItBand | 35124 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35140 | 3 | — | 0480-tools-1.js |
| useTool | 35143 | 12 | — | 0480-tools-1.js |
| toolRow | 35155 | 5 | — | 0480-tools-1.js |
| openTools | 35161 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35231 | 2 | — | 0480-tools-1.js |
| PV | 35234 | 23 | — | 0480-tools-1.js |
| PHYS | 35259 | 146 | — | 0480-tools-1.js |
| typedSig | 35407 | 8 | — | 0480-tools-1.js |
| sigRound | 35419 | 17 | — | 0480-tools-1.js |
| unitShow | 35437 | 1 | — | 0480-tools-1.js |
| supNum | 35438 | 1 | — | 0480-tools-1.js |
| unitDim | 35441 | 8 | — | 0480-tools-1.js |
| closedExpr | 35452 | 1 | — | 0480-tools-1.js |
| physValue | 35453 | 16 | — | 0480-tools-1.js |
| physParse | 35470 | 6 | — | 0480-tools-1.js |
| physAsk | 35489 | 1 | — | 0480-tools-1.js |
| physGate | 35491 | 25 | — | 0480-tools-1.js |
| physSolve | 35516 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35568 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35765 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35766 | 1 | — | 0480-tools-1.js |
| prRng | 35769 | 5 | — | 0480-tools-1.js |
| prGcd | 35774 | 1 | — | 0480-tools-1.js |
| prQ | 35775 | 1 | — | 0480-tools-1.js |
| prQtext | 35776 | 1 | — | 0480-tools-1.js |
| prPoly | 35779 | 9 | — | 0480-tools-1.js |
| prMake | 35789 | 75 | — | 0480-tools-1.js |
| prSteps | 35865 | 1 | — | 0480-tools-1.js |
| prAsk | 35866 | 6 | — | 0480-tools-1.js |
| prAnswer | 35873 | 8 | — | 0480-tools-1.js |
| prParts | 35882 | 7 | — | 0480-tools-1.js |
| prJudge | 35890 | 23 | — | 0480-tools-1.js |
| prHint | 35914 | 11 | — | 0480-tools-1.js |
| prRedo | 35925 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35926 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35927 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35931 | 2 | — | 0480-tools-1.js |
| prIsIT | 35933 | 1 | — | 0480-tools-1.js |
| prSub | 35934 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35935 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35936 | 76 | — | 0480-tools-1.js |
| prAskIT | 36012 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36038 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36050 | 18 | — | 0480-tools-1.js |
| prHintIT | 36069 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36097 | 32 | — | 0480-tools-1.js |
| itGoName | 36245 | 6 | — | 0490-tools-2.js |
| itGo | 36251 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36256 | 23 | — | 0490-tools-2.js |
| openITIndex | 36279 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36293 | 13 | — | 0490-tools-2.js |
| prPrint | 36306 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36316 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36426 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36510 | 1 | — | 0490-tools-2.js |
| cardOf | 36519 | 1 | — | 0490-tools-2.js |
| levelName | 36520 | 1 | — | 0490-tools-2.js |
| openLearn | 36521 | 31 | — | 0490-tools-2.js |
| cardGraph | 36553 | 37 | — | 0490-tools-2.js |
| cardExample | 36594 | 18 | — | 0490-tools-2.js |
| cardSection | 36612 | 1 | — | 0490-tools-2.js |
| symLearned | 36629 | 1 | — | 0490-tools-2.js |
| symDictInto | 36630 | 25 | — | 0490-tools-2.js |
| symExample | 36659 | 7 | — | 0490-tools-2.js |
| symSlider | 36667 | 28 | — | 0490-tools-2.js |
| openSymCard | 36696 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36723 | 33 | — | 0490-tools-2.js |
| openCard | 36757 | 35 | — | 0490-tools-2.js |
| autoArgs | 36793 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36794 | 27 | — | 0490-tools-2.js |
| keyWhere | 36825 | 8 | — | 0490-tools-2.js |
| howShown | 36833 | 1 | — | 0490-tools-2.js |
| howGo | 36834 | 1 | — | 0490-tools-2.js |
| howRow | 36835 | 9 | — | 0490-tools-2.js |
| cardForLine | 36845 | 24 | — | 0490-tools-2.js |
| cardKeys | 36870 | 1 | — | 0490-tools-2.js |
| cardHow | 36875 | 7 | — | 0490-tools-2.js |
| lsE | 36883 | 1 | — | 0490-tools-2.js |
| lsS | 36884 | 1 | — | 0490-tools-2.js |
| ownText | 36886 | 1 | — | 0490-tools-2.js |
| lessonFill | 36897 | 10 | — | 0490-tools-2.js |
| prHow | 36909 | 1 | — | 0490-tools-2.js |
| unitSheet | 36912 | 10 | — | 0490-tools-2.js |
| newestLine | 36925 | 1 | — | 0490-tools-2.js |
| openToolId | 36926 | 1 | — | 0490-tools-2.js |
| open3dTry | 36928 | 7 | — | 0490-tools-2.js |
| needLine | 36935 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36936 | 36 | — | 0490-tools-2.js |
| openAppCard | 36972 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36991 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36996 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37004 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37014 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37048 | 8 | — | 0500-lists.js |
| openLists | 37056 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37080 | 2 | — | 0510-result-actions.js |
| copyActs | 37082 | 1 | — | 0510-result-actions.js |
| valueSheet | 37083 | 6 | — | 0510-result-actions.js |
| resultSheet | 37097 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37110 | 7 | — | 0510-result-actions.js |
| keepResult | 37125 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37135 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37316 | 24 | — | 0520-settings.js |
| openSettings | 37340 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37549 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37591 | 1 | — | 0520-settings.js |
| updateChips | 37592 | 12 | — | 0520-settings.js |
| fitBar | 37612 | 6 | — | 0520-settings.js |
| fitEntry | 37637 | 33 | — | 0520-settings.js |
| fieldInSight | 37672 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37682 | 10 | — | 0520-settings.js |
| precisionOther | 37693 | 6 | — | 0520-settings.js |
| cycle | 37699 | 7 | — | 0520-settings.js |
| quickNow | 37710 | 1 | — | 0520-settings.js |
| quickSheet | 37711 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37733 | 6 | — | 0520-settings.js |
| saveSettings | 37744 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37762 | 5 | — | 0530-about.js |
| shareApp | 37768 | 6 | — | 0530-about.js |
| sendFeedback | 37776 | 9 | — | 0530-about.js |
| openAbout | 37785 | 53 | — | 0530-about.js |
| loadLicenses | 37839 | 10 | — | 0530-about.js |
| openLicenses | 37849 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37878 | 1 | — | 0540-pro.js |
| proPrompt | 37884 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37921 | 5 | — | 0540-pro.js |
| openTerms | 37929 | 1 | — | 0540-pro.js |
| cautionLine | 37935 | 4 | — | 0540-pro.js |
| joinSentences | 37940 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37945 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37957 | 1 | — | 0540-pro.js |
| PRO_LINE | 37959 | 24 | — | 0540-pro.js |
| PRO_INFO | 37984 | 32 | — | 0540-pro.js |
| proFeatures | 38020 | 7 | — | 0540-pro.js |
| proIco | 38050 | 6 | — | 0540-pro.js |
| freeFeatures | 38057 | 6 | — | 0540-pro.js |
| openPro | 38063 | 7 | — | 0540-pro.js |
| proStrip | 38074 | 18 | — | 0540-pro.js |
| fillPro | 38092 | 78 | — | 0540-pro.js |
| buyPro | 38170 | 4 | — | 0540-pro.js |
| restorePro | 38174 | 5 | — | 0540-pro.js |
| proChanged | 38180 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38196 | 30 | — | 0550-export.js |
| plainNumber | 38231 | 4 | — | 0550-export.js |
| clearHistImport | 38243 | 4 | histImport | 0550-export.js |
| importHistory | 38247 | 6 | histImport | 0550-export.js |
| csvContext | 38268 | 6 | — | 0550-export.js |
| readContext | 38274 | 13 | — | 0550-export.js |
| mapSnapshot | 38287 | 1 | — | 0550-export.js |
| fitFormOk | 38292 | 1 | — | 0550-export.js |
| histArith | 38293 | 1 | — | 0550-export.js |
| histValueOk | 38294 | 1 | — | 0550-export.js |
| saysExact | 38297 | 1 | — | 0550-export.js |
| keptValueOk | 38298 | 1 | — | 0550-export.js |
| histDec | 38306 | 1 | — | 0550-export.js |
| histValueCell | 38325 | 1 | — | 0550-export.js |
| histSolFits | 38328 | 9 | — | 0550-export.js |
| histValueFits | 38340 | 21 | — | 0550-export.js |
| histToolFromFile | 38365 | 15 | — | 0550-export.js |
| exprForm | 38384 | 1 | — | 0550-export.js |
| histKeyExpr | 38385 | 1 | — | 0550-export.js |
| histFromComma | 38387 | 7 | — | 0550-export.js |
| histFromFile | 38398 | 6 | — | 0550-export.js |
| histExprFromFile | 38407 | 4 | — | 0550-export.js |
| histMinute | 38413 | 1 | — | 0550-export.js |
| histFileSame | 38426 | 23 | — | 0550-export.js |
| histAnswerKey | 38452 | 6 | — | 0550-export.js |
| histSameLine | 38461 | 2 | — | 0550-export.js |
| renumberRead | 38467 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38482 | 6 | — | 0550-export.js |
| parseHistoryFile | 38489 | 102 | — | 0550-export.js |
| histCsvKey | 38617 | 1 | — | 0550-export.js |
| readHistoryFile | 38626 | 85 | histPinned | 0550-export.js |
| historyFileText | 38715 | 1 | — | 0550-export.js |
| exportHistory | 38718 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38742 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38747 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38755 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38765 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38771 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38780 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38798 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38828 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38851 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38863 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38874 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38915 | 7 | — | 0570-back-pause.js |
| resetKeys | 38926 | 5 | — | 0570-back-pause.js |
| resetSheet | 38931 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38956 | 12 | — | 0570-back-pause.js |
| undoReady | 38970 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38974 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38976 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38979 | 7 | — | 0570-back-pause.js |
| resetAll | 38986 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39016 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39025 | 23 | — | 0570-back-pause.js |
| defsOf | 39048 | 1 | — | 0570-back-pause.js |
| namesGone | 39050 | 10 | — | 0570-back-pause.js |
| putBackLater | 39063 | 7 | — | 0570-back-pause.js |
| lostSheet | 39072 | 10 | — | 0570-back-pause.js |
| resetUndo | 39082 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39143 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39152 | 4 | — | 0570-back-pause.js |
| plainObj | 39156 | 1 | — | 0570-back-pause.js |
| keptInner | 39158 | 1 | — | 0570-back-pause.js |
| nameOk | 39160 | 1 | — | 0570-back-pause.js |
| textOk | 39161 | 1 | — | 0570-back-pause.js |
| defVarOk | 39162 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39163 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39166 | 2 | — | 0570-back-pause.js |
| backupValue | 39169 | 57 | — | 0570-back-pause.js |
| backupCheck | 39229 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39278 | 4 | — | 0570-back-pause.js |
| utf8Size | 39303 | 10 | — | 0570-back-pause.js |
| megabytes | 39313 | 1 | — | 0570-back-pause.js |
| groupedInt | 39314 | 1 | — | 0570-back-pause.js |
| backupOver | 39316 | 35 | — | 0570-back-pause.js |
| backupData | 39352 | 24 | — | 0570-back-pause.js |
| backupExport | 39376 | 31 | — | 0570-back-pause.js |
| backupSaved | 39408 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39422 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39440 | 13 | — | 0570-back-pause.js |
| backupArrived | 39454 | 7 | — | 0570-back-pause.js |
| backupSheet | 39462 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39492 | 1 | — | 0570-back-pause.js |
| defineEach | 39494 | 13 | — | 0570-back-pause.js |
| backupApply | 39507 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39558 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39559 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39592 | 3 | — | 0580-boot.js |
| activeSkin | 39595 | 1 | — | 0580-boot.js |
| skinFace | 39597 | 6 | — | 0580-boot.js |
| openSettingAt | 39604 | 8 | — | 0580-boot.js |
| openThemes | 39613 | 5 | — | 0580-boot.js |
| closeSkinTip | 39623 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39624 | 21 | skinTip | 0580-boot.js |
| tellBars | 39648 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39658 | 7 | — | 0580-boot.js |
| addKeyHint | 39666 | 4 | — | 0580-boot.js |
| syncKeyHints | 39670 | 6 | — | 0580-boot.js |
| fitKeyHints | 39678 | 13 | — | 0580-boot.js |
| applyTheme | 39692 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39723 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39748 | 18 | — | 0580-boot.js |
| chooseLanguage | 39769 | 5 | — | 0580-boot.js |
| langAutoLabel | 39775 | 5 | — | 0580-boot.js |
| langAutoNote | 39780 | 1 | — | 0580-boot.js |
| setLanguage | 39781 | 27 | — | 0580-boot.js |
| laterScript | 39837 | 23 | — | 0580-boot.js |
| holdTaps | 39862 | 18 | — | 0580-boot.js |
| readKatex | 39881 | 19 | — | 0580-boot.js |
| wordsMoved | 39904 | 7 | — | 0580-boot.js |
| afterStart | 39911 | 1 | — | 0580-boot.js |
| boot | 39912 | 38 | — | 0580-boot.js |
| startEngine | 39952 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39954 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40001 | 7 | — | 0580-boot.js |
