# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,399、ページの関数の一番上の関数 1,854、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25258 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33844 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32839 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26701 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6038 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34769 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30444 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25002 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28168 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15269 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27374 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37704 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18707 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24087 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10047 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21391 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35929 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23080 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22163 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18930 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12601 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23879 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32432 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28615 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19494 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35620 | 146 | tools | 0480-tools-1.js |
| revShells | 18186 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18450 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5336 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15998 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12772 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11791 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28796 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9165 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28939 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32711 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 64 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 13977 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 39922 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5960 | 4 | 2 | commit, commitWork |
| stopping | 5960 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39987 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3777 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5960 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13286 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13977 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38605 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39227 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3777 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29853 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38117 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3777 | 2 | 1 | exprChanged |
| busyTimer | 5960 | 2 | 1 | commitWork |
| flashTimer | 6331 | 2 | 1 | flashRecorded |
| iRad | 16413 | 2 | 1 | computeCurveSolid |
| engineError | 38117 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 984 | 1 | 1 | applyTextSize |
| tapRef | 1982 | 1 | 1 | insertResult |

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
| textMax | 962 | 1 | — | 0040-settings.js |
| clampText | 963 | 1 | — | 0040-settings.js |
| textFactor | 964 | 1 | — | 0040-settings.js |
| textScale | 965 | 1 | — | 0040-settings.js |
| histScale | 966 | 1 | — | 0040-settings.js |
| wrapMode | 974 | 1 | — | 0040-settings.js |
| wrapChars | 975 | 1 | — | 0040-settings.js |
| applyWrap | 976 | 5 | — | 0040-settings.js |
| applyTextSize | 985 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 1001 | 5 | refitT | 0040-settings.js |
| setTextFactor | 1008 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1084 | 4 | — | 0050-number-format.js |
| localeFormat | 1091 | 11 | — | 0050-number-format.js |
| groupLike | 1109 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1124 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1166 | 14 | — | 0050-number-format.js |
| isDigit | 1180 | 1 | — | 0050-number-format.js |
| dotInComma | 1182 | 1 | — | 0050-number-format.js |
| ungroupDots | 1188 | 5 | — | 0050-number-format.js |
| unApart | 1196 | 1 | — | 0050-number-format.js |
| toInternal | 1197 | 12 | — | 0050-number-format.js |
| basedPoint | 1210 | 1 | — | 0050-number-format.js |
| toDisplay | 1215 | 1 | — | 0050-number-format.js |
| answerDisplay | 1217 | 1 | — | 0050-number-format.js |
| withSigns | 1218 | 7 | — | 0050-number-format.js |
| displayed | 1225 | 8 | — | 0050-number-format.js |
| mathSource | 1250 | 13 | — | 0050-number-format.js |
| commaMath | 1264 | 17 | — | 0050-number-format.js |
| decSign | 1282 | 1 | — | 0050-number-format.js |
| digitSpaces | 1285 | 1 | — | 0050-number-format.js |
| barsProblem | 1289 | 5 | — | 0050-number-format.js |
| givenExpr | 1296 | 4 | — | 0050-number-format.js |
| formatProblem | 1301 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1355 | 8 | — | 0060-pro.js |
| proOffered | 1363 | 1 | — | 0060-pro.js |
| hasPro | 1364 | 1 | — | 0060-pro.js |
| proGate | 1435 | 6 | — | 0060-pro.js |
| maxPrecision | 1441 | 1 | — | 0060-pro.js |
| try3dLeft | 1451 | 4 | — | 0060-pro.js |
| can3d | 1455 | 1 | — | 0060-pro.js |
| may3d | 1457 | 1 | — | 0060-pro.js |
| open3dOk | 1459 | 6 | — | 0060-pro.js |
| startTry3d | 1465 | 6 | — | 0060-pro.js |
| endTry3d | 1472 | 7 | — | 0060-pro.js |
| showTry3d | 1479 | 1 | — | 0060-pro.js |
| trycadLeft | 1484 | 1 | — | 0060-pro.js |
| trycadMark | 1488 | 1 | — | 0060-pro.js |
| trycadWasOn | 1489 | 1 | — | 0060-pro.js |
| cadOk | 1490 | 12 | — | 0060-pro.js |
| endTrycad | 1502 | 6 | — | 0060-pro.js |
| left3d | 1510 | 6 | — | 0060-pro.js |
| reviewApi | 1540 | 4 | — | 0060-pro.js |
| reviewRec | 1544 | 1 | — | 0060-pro.js |
| installTime | 1552 | 6 | — | 0060-pro.js |
| reviewWhy | 1559 | 22 | — | 0060-pro.js |
| reviewMoment | 1582 | 6 | — | 0060-pro.js |
| askReview | 1588 | 6 | — | 0060-pro.js |
| reviewNote | 1594 | 1 | — | 0060-pro.js |
| noteUse | 1600 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1605 | 9 | — | 0060-pro.js |
| reviewDone | 1615 | 7 | — | 0060-pro.js |
| decimalsOnly | 1629 | 1 | — | 0060-pro.js |
| withFraction | 1631 | 1 | — | 0060-pro.js |
| optsFor | 1632 | 4 | — | 0060-pro.js |
| addNotes | 1639 | 4 | — | 0060-pro.js |
| exactBeside | 1646 | 4 | — | 0060-pro.js |
| plainerForms | 1650 | 19 | — | 0060-pro.js |
| engineOpts | 1669 | 7 | — | 0060-pro.js |
| timeLimit | 1701 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1719 | 14 | — | 0070-history.js |
| histLineCheck | 1761 | 16 | — | 0070-history.js |
| validAnsNo | 1777 | 1 | — | 0070-history.js |
| histNoOf | 1795 | 1 | — | 0070-history.js |
| numberLines | 1798 | 6 | histNo | 0070-history.js |
| ansSkip | 1813 | 1 | — | 0070-history.js |
| setAnsNos | 1822 | 4 | ansNos | 0070-history.js |
| ansOf | 1828 | 13 | — | 0070-history.js |
| ansFollowHistory | 1843 | 9 | — | 0070-history.js |
| ansOfNow | 1853 | 7 | — | 0070-history.js |
| keepAsAns | 1862 | 15 | — | 0070-history.js |
| ansAgain | 1877 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1900 | 6 | — | 0070-history.js |
| ansNowAt | 1907 | 6 | — | 0070-history.js |
| toAsk | 1928 | 1 | — | 0070-history.js |
| askUses | 1929 | 16 | — | 0070-history.js |
| saveHistoryNow | 1946 | 1 | — | 0070-history.js |
| trimHistory | 1949 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 2008 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2014 | 1 | — | 0080-elements-1.js |
| histUser | 2015 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2016 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2042 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2083 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2089 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2110 | 1 | — | 0080-elements-1.js |
| pinchApply | 2113 | 9 | — | 0080-elements-1.js |
| freezeLong | 2126 | 9 | — | 0080-elements-1.js |
| thawLong | 2135 | 1 | — | 0080-elements-1.js |
| bindPinch | 2136 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2246 | 1 | — | 0080-elements-1.js |
| backToDigits | 2285 | 1 | — | 0080-elements-1.js |
| makeKey | 2286 | 50 | — | 0080-elements-1.js |
| bindPress | 2339 | 25 | — | 0080-elements-1.js |
| openVarPop | 2367 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2380 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2386 | 1 | — | 0080-elements-1.js |
| symPage | 2390 | 23 | — | 0080-elements-1.js |
| symFindKey | 2415 | 1 | — | 0080-elements-1.js |
| openSymFind | 2416 | 14 | — | 0080-elements-1.js |
| symFields | 2432 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2450 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2498 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2521 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2522 | 12 | — | 0080-elements-1.js |
| setPage | 2534 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2547 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2560 | 9 | — | 0080-elements-1.js |
| progOn | 2580 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2581 | 4 | — | 0080-elements-1.js |
| progType | 2586 | 7 | — | 0080-elements-1.js |
| progInt | 2594 | 5 | — | 0080-elements-1.js |
| progParts | 2599 | 11 | — | 0080-elements-1.js |
| progBand | 2611 | 10 | progEl | 0080-elements-1.js |
| progSave | 2621 | 1 | — | 0080-elements-1.js |
| rpnClean | 2637 | 10 | — | 0080-elements-1.js |
| rpnItem | 2648 | 8 | — | 0080-elements-1.js |
| rpnLine | 2657 | 1 | — | 0080-elements-1.js |
| rpnFill | 2659 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2666 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2673 | 1 | — | 0080-elements-1.js |
| rpnSave | 2675 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2676 | 1 | — | 0080-elements-1.js |
| rpnKey | 2680 | 7 | — | 0080-elements-1.js |
| rpnArg | 2690 | 14 | — | 0080-elements-1.js |
| rpnWork | 2707 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2717 | 1 | — | 0080-elements-1.js |
| rpnTake | 2718 | 16 | — | 0080-elements-1.js |
| rpnOp | 2734 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2759 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2770 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2781 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2787 | 7 | — | 0080-elements-1.js |
| rpnShown | 2798 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2811 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2840 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2843 | 6 | — | 0080-elements-1.js |
| progRefresh | 2850 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2855 | 37 | — | 0080-elements-1.js |
| stepArrow | 2895 | 1 | — | 0080-elements-1.js |
| offersWords | 2907 | 6 | — | 0080-elements-1.js |
| setExpr | 2955 | 5 | — | 0080-elements-1.js |
| nfOpts | 2964 | 1 | — | 0080-elements-1.js |
| tgt | 2968 | 1 | — | 0080-elements-1.js |
| boxed | 2968 | 1 | — | 0080-elements-1.js |
| targetChanged | 2971 | 1 | — | 0080-elements-1.js |
| boxSelected | 2973 | 1 | — | 0080-elements-1.js |
| stepOver | 2975 | 1 | — | 0080-elements-1.js |
| insert | 2976 | 43 | — | 0080-elements-1.js |
| naturalNow | 3023 | 1 | — | 0080-elements-1.js |
| naturalKey | 3025 | 17 | — | 0080-elements-1.js |
| naturalMove | 3044 | 11 | — | 0080-elements-1.js |
| mlOn | 3063 | 1 | — | 0080-elements-1.js |
| mlSetup | 3073 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3104 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3106 | 1 | — | 0080-elements-1.js |
| mlFromField | 3110 | 23 | — | 0080-elements-1.js |
| mlPlain | 3133 | 5 | — | 0080-elements-1.js |
| mlChanged | 3140 | 9 | — | 0080-elements-1.js |
| mlText | 3149 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3150 | 2 | — | 0080-elements-1.js |
| mlWords | 3153 | 5 | — | 0080-elements-1.js |
| mlInsert | 3159 | 15 | — | 0080-elements-1.js |
| mlAction | 3175 | 8 | — | 0080-elements-1.js |
| action | 3183 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3274 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3388 | 14 | — | 0080-elements-1.js |
| autosize | 3402 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3425 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3432 | 15 | — | 0080-elements-1.js |
| revealX | 3447 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3470 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3509 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3510 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3546 | 1 | — | 0086-key-modes.js |
| kmParen | 3548 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3554 | 5 | — | 0086-key-modes.js |
| kmBuild | 3559 | 12 | — | 0086-key-modes.js |
| firstModes | 3580 | 5 | — | 0086-key-modes.js |
| kmTitle | 3593 | 1 | — | 0086-key-modes.js |
| kmChoose | 3594 | 5 | — | 0086-key-modes.js |
| kmSet | 3599 | 5 | — | 0086-key-modes.js |
| kmSync | 3605 | 24 | — | 0086-key-modes.js |
| kmLeave | 3630 | 1 | — | 0086-key-modes.js |
| focusExpr | 3631 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3645 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3665 | 9 | — | 0090-elements-2.js |
| givenRead | 3681 | 61 | — | 0090-elements-2.js |
| stopped | 3743 | 1 | — | 0090-elements-2.js |
| partOnly | 3745 | 14 | — | 0090-elements-2.js |
| leftOver | 3760 | 4 | — | 0090-elements-2.js |
| normalizeField | 3767 | 7 | — | 0090-elements-2.js |
| draftNow | 3779 | 1 | — | 0090-elements-2.js |
| syncTyping | 3820 | 1 | — | 0090-elements-2.js |
| widthsNow | 3825 | 1 | — | 0090-elements-2.js |
| exprChanged | 3828 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3852 | 1 | — | 0090-elements-2.js |
| asRead | 3853 | 1 | — | 0090-elements-2.js |
| treeProblem | 3876 | 30 | — | 0090-elements-2.js |
| isOpen | 3907 | 1 | — | 0090-elements-2.js |
| updateMathView | 3911 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3945 | 9 | — | 0090-elements-2.js |
| mathMarks | 3957 | 9 | — | 0090-elements-2.js |
| naturalSource | 3972 | 8 | — | 0090-elements-2.js |
| revealAt | 3980 | 10 | — | 0090-elements-2.js |
| revealIn | 3991 | 5 | — | 0090-elements-2.js |
| inputNotes | 4042 | 72 | — | 0090-elements-2.js |
| withNotes | 4116 | 10 | — | 0090-elements-2.js |
| previewFor | 4128 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4153 | 9 | — | 0090-elements-2.js |
| previewRefs | 4165 | 9 | — | 0090-elements-2.js |
| stopPreview | 4176 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4177 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4216 | 17 | — | 0090-elements-2.js |
| resultOf | 4235 | 1 | — | 0090-elements-2.js |
| shownText | 4236 | 6 | — | 0090-elements-2.js |
| displayResult | 4242 | 7 | — | 0090-elements-2.js |
| typedAgain | 4253 | 5 | — | 0090-elements-2.js |
| copyResultText | 4258 | 5 | — | 0090-elements-2.js |
| latexOf | 4266 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4300 | 20 | — | 0090-elements-2.js |
| ungroupText | 4322 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4328 | 4 | — | 0090-elements-2.js |
| resultText | 4332 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4343 | 40 | — | 0090-elements-2.js |
| supText | 4396 | 1 | — | 0090-elements-2.js |
| topApprox | 4398 | 13 | — | 0090-elements-2.js |
| answerWords | 4414 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4422 | 1 | — | 0090-elements-2.js |
| solved | 4423 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4426 | 1 | — | 0090-elements-2.js |
| resultLines | 4436 | 7 | — | 0090-elements-2.js |
| hasUnits | 4444 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4452 | 7 | — | 0090-elements-2.js |
| numberNodes | 4462 | 41 | — | 0090-elements-2.js |
| plainInto | 4504 | 14 | — | 0090-elements-2.js |
| groupText | 4524 | 14 | — | 0090-elements-2.js |
| mathWords | 4542 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4606 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4637 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4674 | 13 | — | 0090-elements-2.js |
| showResult | 4688 | 9 | — | 0090-elements-2.js |
| nearFit | 4697 | 12 | — | 0090-elements-2.js |
| showOnly | 4709 | 20 | — | 0090-elements-2.js |
| showReply | 4729 | 1 | — | 0090-elements-2.js |
| fitLines | 4732 | 37 | — | 0090-elements-2.js |
| isMathWord | 4772 | 1 | — | 0090-elements-2.js |
| mathResult | 4775 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4990 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4991 | 6 | — | 0090-elements-2.js |
| argName | 5077 | 8 | — | 0090-elements-2.js |
| argNames | 5085 | 1 | — | 0090-elements-2.js |
| kindText | 5086 | 7 | — | 0090-elements-2.js |
| lineMessage | 5096 | 1 | — | 0090-elements-2.js |
| localMessage | 5097 | 1 | — | 0090-elements-2.js |
| engineMessage | 5098 | 16 | — | 0090-elements-2.js |
| sayable | 5122 | 1 | — | 0090-elements-2.js |
| POLE | 5123 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5124 | 1 | — | 0090-elements-2.js |
| typedCall | 5126 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5130 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5141 | 1 | — | 0100-giac-1.js |
| casKind | 5145 | 4 | — | 0100-giac-1.js |
| lateReply | 5149 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5151 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5164 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5165 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5175 | 7 | — | 0100-giac-1.js |
| casHint | 5183 | 13 | — | 0100-giac-1.js |
| casLoad | 5199 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5203 | 9 | — | 0100-giac-1.js |
| casFailText | 5214 | 1 | — | 0100-giac-1.js |
| casPlain | 5221 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5222 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5227 | 6 | — | 0100-giac-1.js |
| casChecks | 5236 | 1 | — | 0100-giac-1.js |
| casSame | 5237 | 1 | — | 0100-giac-1.js |
| casClose | 5237 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5238 | 1 | — | 0100-giac-1.js |
| casCheck | 5238 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5245 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5275 | 21 | — | 0100-giac-1.js |
| casAngled | 5301 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5307 | 16 | — | 0100-giac-1.js |
| casSigned | 5326 | 9 | — | 0100-giac-1.js |
| casTry | 5336 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5484 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5507 | 65 | — | 0100-giac-1.js |
| whyNone | 5573 | 6 | — | 0100-giac-1.js |
| topArgs | 5580 | 10 | — | 0100-giac-1.js |
| orderNote | 5592 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5595 | 1 | — | 0100-giac-1.js |
| engineForm | 5596 | 1 | — | 0100-giac-1.js |
| exactAgain | 5607 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5618 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5656 | 15 | — | 0100-giac-1.js |
| quantityName | 5671 | 1 | — | 0100-giac-1.js |
| dimText | 5673 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5685 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5695 | 11 | — | 0100-giac-1.js |
| targetOf | 5707 | 19 | — | 0100-giac-1.js |
| dimSum | 5727 | 1 | — | 0100-giac-1.js |
| powersOf | 5728 | 1 | — | 0100-giac-1.js |
| sourceOf | 5730 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5749 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5750 | 1 | — | 0100-giac-1.js |
| otherKind | 5751 | 1 | — | 0100-giac-1.js |
| nearKind | 5754 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5812 | 25 | — | 0100-giac-1.js |
| showPreview | 5845 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5855 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5856 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5857 | 39 | — | 0100-giac-1.js |
| inchHint | 5899 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5913 | 1 | — | 0100-giac-1.js |
| symbolNote | 5916 | 21 | — | 0100-giac-1.js |
| inNote | 5938 | 4 | — | 0100-giac-1.js |
| inchNote | 5942 | 10 | — | 0100-giac-1.js |
| cutMessage | 5953 | 6 | — | 0100-giac-1.js |
| STARTING | 5960 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5975 | 1 | — | 0100-giac-1.js |
| fieldStep | 5976 | 1 | — | 0100-giac-1.js |
| later | 5977 | 1 | — | 0100-giac-1.js |
| waits | 5978 | 1 | — | 0100-giac-1.js |
| commit | 5999 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6018 | 5 | — | 0100-giac-1.js |
| unanswered | 6025 | 7 | — | 0100-giac-1.js |
| exactCame | 6035 | 3 | — | 0100-giac-1.js |
| commitWork | 6038 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6323 | 1 | — | 0100-giac-1.js |
| keptStale | 6324 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6328 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6332 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6343 | 11 | — | 0100-giac-1.js |
| keepLine | 6354 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6395 | 20 | — | 0100-giac-1.js |
| releaseKept | 6417 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6450 | 1 | — | 0100-giac-1.js |
| keptCut | 6457 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6508 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6533 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6566 | 16 | — | 0100-giac-1.js |
| definitionKept | 6584 | 23 | — | 0100-giac-1.js |
| definitionMade | 6607 | 11 | — | 0100-giac-1.js |
| setInput | 6618 | 13 | — | 0100-giac-1.js |
| hasAns | 6637 | 1 | — | 0110-giac-2.js |
| ansResolved | 6638 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6659 | 7 | — | 0110-giac-2.js |
| announce | 6691 | 7 | — | 0110-giac-2.js |
| formBoxes | 6721 | 1 | — | 0110-giac-2.js |
| cfRow | 6723 | 1 | — | 0110-giac-2.js |
| cfCol | 6724 | 1 | — | 0110-giac-2.js |
| cfOp | 6725 | 1 | — | 0110-giac-2.js |
| cfBig | 6726 | 1 | — | 0110-giac-2.js |
| cfT | 6727 | 1 | — | 0110-giac-2.js |
| cfLbl | 6728 | 1 | — | 0110-giac-2.js |
| textWidth | 6828 | 1 | — | 0110-giac-2.js |
| cfTeX | 6830 | 1 | — | 0110-giac-2.js |
| renderTeX | 6831 | 4 | — | 0110-giac-2.js |
| scanBox | 6839 | 11 | — | 0110-giac-2.js |
| boxText | 6851 | 5 | — | 0110-giac-2.js |
| asUnknown | 6859 | 5 | — | 0110-giac-2.js |
| formUnknown | 6867 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6869 | 9 | — | 0110-giac-2.js |
| formVar | 6879 | 5 | — | 0110-giac-2.js |
| formValue | 6884 | 10 | — | 0110-giac-2.js |
| eqNames | 6895 | 4 | — | 0110-giac-2.js |
| countEq | 6899 | 1 | — | 0110-giac-2.js |
| formProblems | 6901 | 36 | — | 0110-giac-2.js |
| formMissing | 6938 | 9 | — | 0110-giac-2.js |
| openForm | 6948 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7071 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7133 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7157 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7207 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7211 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7246 | 7 | — | 0110-giac-2.js |
| showCellPos | 7253 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7258 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7287 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7297 | 1 | — | 0110-giac-2.js |
| buildEquations | 7298 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7332 | 2 | — | 0110-giac-2.js |
| removeEquation | 7334 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7345 | 6 | — | 0110-giac-2.js |
| eqSide | 7352 | 5 | — | 0110-giac-2.js |
| solveExpr | 7357 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7371 | 4 | — | 0110-giac-2.js |
| closeForm | 7375 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7387 | 4 | — | 0110-giac-2.js |
| focusBox | 7394 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7403 | 11 | — | 0110-giac-2.js |
| formEnter | 7417 | 17 | — | 0110-giac-2.js |
| formChanged | 7434 | 68 | — | 0110-giac-2.js |
| revealResult | 7506 | 14 | — | 0110-giac-2.js |
| formInsert | 7521 | 16 | — | 0110-giac-2.js |
| formCalculate | 7537 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7570 | 8 | — | 0110-giac-2.js |
| formRestore | 7578 | 8 | — | 0110-giac-2.js |
| formRemember | 7587 | 19 | — | 0110-giac-2.js |
| keepDraft | 7609 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7614 | 5 | — | 0110-giac-2.js |
| formStep | 7620 | 14 | — | 0110-giac-2.js |
| formClear | 7634 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7645 | 23 | — | 0110-giac-2.js |
| matrixCells | 7669 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7679 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7692 | 8 | — | 0110-giac-2.js |
| tableIn | 7709 | 19 | — | 0110-giac-2.js |
| splitRow | 7728 | 1 | — | 0110-giac-2.js |
| pasteValue | 7744 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7752 | 10 | — | 0110-giac-2.js |
| pastedValues | 7763 | 7 | — | 0110-giac-2.js |
| pastedCells | 7771 | 8 | — | 0110-giac-2.js |
| pasteText | 7781 | 6 | — | 0110-giac-2.js |
| clipApi | 7790 | 1 | — | 0110-giac-2.js |
| clipShow | 7793 | 4 | — | 0110-giac-2.js |
| clipLook | 7797 | 8 | — | 0110-giac-2.js |
| clipPaste | 7805 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7818 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7887 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7896 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7925 | 27 | — | 0110-giac-2.js |
| parseBlock | 7953 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7967 | 21 | — | 0110-giac-2.js |
| formPaste | 7988 | 28 | — | 0110-giac-2.js |
| splitTop | 8018 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8029 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8072 | 9 | — | 0110-giac-2.js |
| hasX | 8087 | 1 | — | 0110-giac-2.js |
| r6 | 8088 | 1 | — | 0110-giac-2.js |
| eqVars | 8089 | 4 | — | 0110-giac-2.js |
| formGraphable | 8093 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8113 | 12 | — | 0110-giac-2.js |
| around | 8125 | 1 | — | 0110-giac-2.js |
| pairText | 8127 | 1 | — | 0110-giac-2.js |
| formGraph | 8128 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8212 | 11 | — | 0120-giac-3.js |
| plotSystem | 8224 | 15 | — | 0120-giac-3.js |
| matrixRows | 8250 | 15 | — | 0120-giac-3.js |
| graphRoute | 8265 | 39 | — | 0120-giac-3.js |
| graphOf | 8304 | 23 | — | 0120-giac-3.js |
| graphLabel | 8328 | 2 | — | 0120-giac-3.js |
| plottable | 8335 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8347 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8364 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8374 | 1 | — | 0120-giac-3.js |
| beforeClose | 8376 | 4 | — | 0120-giac-3.js |
| selectBox | 8382 | 17 | — | 0120-giac-3.js |
| firstPart | 8401 | 1 | — | 0120-giac-3.js |
| referenceParts | 8415 | 1 | — | 0120-giac-3.js |
| referenceText | 8416 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8417 | 1 | — | 0120-giac-3.js |
| lineRefs | 8419 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8420 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8447 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8469 | 1 | — | 0120-giac-3.js |
| asValue | 8472 | 1 | — | 0120-giac-3.js |
| refsPut | 8474 | 23 | — | 0120-giac-3.js |
| putAns | 8503 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8514 | 1 | — | 0120-giac-3.js |
| isOwnName | 8525 | 1 | — | 0120-giac-3.js |
| ansApart | 8526 | 1 | — | 0120-giac-3.js |
| ansFixed | 8527 | 12 | — | 0120-giac-3.js |
| ansNot | 8539 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8554 | 1 | — | 0120-giac-3.js |
| hasConstant | 8587 | 4 | — | 0120-giac-3.js |
| madeFunction | 8592 | 1 | — | 0120-giac-3.js |
| rowValue | 8594 | 10 | — | 0120-giac-3.js |
| wrapValue | 8609 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8612 | 7 | — | 0120-giac-3.js |
| roundHowText | 8620 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8626 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8632 | 1 | — | 0120-giac-3.js |
| sureZeros | 8637 | 6 | — | 0120-giac-3.js |
| endsOf | 8644 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8648 | 1 | — | 0120-giac-3.js |
| farFrom | 8650 | 8 | — | 0120-giac-3.js |
| halfUlp | 8659 | 1 | — | 0120-giac-3.js |
| keptValue | 8667 | 11 | — | 0120-giac-3.js |
| applyUnc | 8680 | 1 | — | 0120-giac-3.js |
| settlePM | 8685 | 1 | — | 0120-giac-3.js |
| settleUnc | 8690 | 24 | — | 0120-giac-3.js |
| pmRight | 8731 | 1 | — | 0120-giac-3.js |
| lossKind | 8732 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8747 | 1 | — | 0120-giac-3.js |
| lossFound | 8751 | 18 | — | 0120-giac-3.js |
| settleLoss | 8771 | 35 | — | 0120-giac-3.js |
| lossPreview | 8808 | 6 | — | 0120-giac-3.js |
| decParts | 8816 | 1 | — | 0120-giac-3.js |
| sigDigits | 8818 | 1 | — | 0120-giac-3.js |
| roundSig | 8820 | 1 | — | 0120-giac-3.js |
| decAgree | 8822 | 1 | — | 0120-giac-3.js |
| curPrecision | 8824 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8828 | 1 | — | 0120-giac-3.js |
| ansBack | 8844 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8861 | 1 | — | 0120-giac-3.js |
| bigGet | 8867 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8870 | 1 | — | 0120-giac-3.js |
| bigTried | 8871 | 1 | — | 0120-giac-3.js |
| hpGet | 8872 | 1 | — | 0120-giac-3.js |
| selUnc | 8876 | 5 | — | 0120-giac-3.js |
| lineUsable | 8882 | 1 | — | 0120-giac-3.js |
| refApprox | 8884 | 7 | — | 0120-giac-3.js |
| refineRefs | 8895 | 36 | — | 0120-giac-3.js |
| askExact | 8941 | 8 | — | 0120-giac-3.js |
| askValue | 8949 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8965 | 23 | — | 0120-giac-3.js |
| knowSure | 8990 | 26 | — | 0120-giac-3.js |
| sureRefs | 9017 | 6 | — | 0120-giac-3.js |
| lineAgain | 9028 | 1 | — | 0120-giac-3.js |
| ungrouped | 9029 | 1 | — | 0120-giac-3.js |
| bigExact | 9030 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9071 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9083 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9089 | 4 | — | 0120-giac-3.js |
| insertResult | 9094 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9132 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9141 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9143 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9149 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9150 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9158 | 1 | — | 0120-giac-3.js |
| renderHistory | 9166 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9205 | 6 | — | 0120-giac-3.js |
| drawOlder | 9211 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9228 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9232 | 12 | — | 0120-giac-3.js |
| seenExpr | 9245 | 1 | — | 0120-giac-3.js |
| historyItem | 9247 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9312 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9338 | 16 | — | 0120-giac-3.js |
| oneItems | 9361 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9362 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9363 | 11 | — | 0120-giac-3.js |
| oneLines | 9374 | 19 | — | 0120-giac-3.js |
| edgeFade | 9395 | 6 | — | 0120-giac-3.js |
| fadeSel | 9405 | 1 | — | 0120-giac-3.js |
| fadesIn | 9406 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9419 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9432 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9466 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9488 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9489 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9497 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9532 | 1 | — | 0120-giac-3.js |
| historyMenu | 9533 | 93 | — | 0120-giac-3.js |
| functionOfX | 9628 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9637 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9652 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9711 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9718 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9728 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9740 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9755 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9760 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9773 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9775 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9788 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9791 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9812 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9818 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9819 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9826 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9856 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9857 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9861 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9880 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9999 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10047 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10237 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10302 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10337 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10358 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11472 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11486 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11489 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11495 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11496 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11513 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11517 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11518 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11530 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11540 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11602 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11642 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11775 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11812 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11819 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11820 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11832 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11833 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11834 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11835 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11841 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11870 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11877 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11889 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11898 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11914 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11968 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12009 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12018 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12027 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12036 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12046 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12062 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12070 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12076 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12092 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12096 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12108 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12109 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12111 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12114 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12120 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12136 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12137 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12139 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12146 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12167 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12178 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12189 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12212 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12222 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12232 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12239 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12247 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12248 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12297 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12301 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12313 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12367 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12379 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12397 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12398 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12399 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12399 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12399 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12403 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12414 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12415 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12421 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12438 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12445 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12456 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12464 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12492 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12494 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12508 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12523 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12556 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12570 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12577 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12578 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12596 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12601 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12764 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12775 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12793 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12802 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12823 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12829 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12850 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12856 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12866 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12881 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12914 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12919 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12958 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12986 | 4 | — | 0150-a-line-of-the.js |
| layers | 12990 | 18 | — | 0150-a-line-of-the.js |
| panel | 13010 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13055 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13130 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13161 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13178 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13229 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13259 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13287 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13292 | 14 | — | 0160-examples.js |
| runStarter | 13306 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13316 | 1 | — | 0160-examples.js |
| useExample | 13458 | 4 | — | 0160-examples.js |
| openExamples | 13462 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13498 | 8 | — | 0170-catalogs.js |
| readCatalog | 13521 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13590 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13598 | 7 | — | 0170-catalogs.js |
| catName | 13646 | 1 | — | 0170-catalogs.js |
| openCatalog | 13816 | 67 | — | 0170-catalogs.js |
| localName | 13888 | 8 | — | 0170-catalogs.js |
| catalogRow | 13896 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13937 | 6 | — | 0170-catalogs.js |
| argSep | 13945 | 1 | — | 0170-catalogs.js |
| syntaxText | 13946 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13957 | 4 | — | 0170-catalogs.js |
| useItem | 13961 | 5 | — | 0170-catalogs.js |
| unitText | 14004 | 5 | — | 0170-catalogs.js |
| loadSugData | 14009 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14016 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14044 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14060 | 15 | — | 0170-catalogs.js |
| unitsIn | 14077 | 14 | — | 0170-catalogs.js |
| unitNote | 14091 | 1 | — | 0170-catalogs.js |
| conversionChips | 14154 | 13 | — | 0170-catalogs.js |
| nameChips | 14169 | 40 | — | 0170-catalogs.js |
| ownChips | 14210 | 7 | — | 0170-catalogs.js |
| unitCategory | 14218 | 4 | — | 0170-catalogs.js |
| showSuggest | 14222 | 11 | — | 0170-catalogs.js |
| applySuggest | 14234 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14260 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14302 | 62 | — | 0170-catalogs.js |
| argContext | 14370 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14388 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14425 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14459 | 1 | — | 0180-plot.js |
| topParts | 14461 | 12 | — | 0180-plot.js |
| topEquals | 14474 | 9 | — | 0180-plot.js |
| polarText | 14484 | 1 | — | 0180-plot.js |
| lineItems | 14486 | 28 | — | 0180-plot.js |
| equal2dKey | 14518 | 1 | — | 0180-plot.js |
| equal2dFor | 14519 | 9 | — | 0180-plot.js |
| plotItems | 14528 | 7 | — | 0180-plot.js |
| itemDefines | 14538 | 1 | — | 0180-plot.js |
| boxKind | 14553 | 1 | — | 0180-plot.js |
| tRange | 14555 | 1 | — | 0180-plot.js |
| sampleCurve | 14557 | 28 | — | 0180-plot.js |
| marchCells | 14587 | 48 | — | 0180-plot.js |
| gridAxis | 14635 | 1 | — | 0180-plot.js |
| computeImplicit | 14637 | 50 | — | 0180-plot.js |
| implicitWindow | 14688 | 8 | — | 0180-plot.js |
| shownExpr | 14699 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14711 | 1 | — | 0190-sliders.js |
| fkLetters | 14714 | 4 | — | 0190-sliders.js |
| sliderLetters | 14718 | 10 | — | 0190-sliders.js |
| withSliders | 14729 | 4 | — | 0190-sliders.js |
| sliderOf | 14736 | 9 | — | 0190-sliders.js |
| sliderSet | 14745 | 5 | — | 0190-sliders.js |
| sliderValues | 14750 | 5 | — | 0190-sliders.js |
| sliderShown | 14755 | 1 | — | 0190-sliders.js |
| sliderBox | 14758 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14886 | 22 | — | 0190-sliders.js |
| sliderGif | 14910 | 39 | — | 0190-sliders.js |
| frameWithBand | 14950 | 12 | — | 0190-sliders.js |
| closedCurve | 14964 | 6 | — | 0190-sliders.js |
| selfCrossings | 14976 | 35 | — | 0190-sliders.js |
| crossesItself | 15011 | 40 | — | 0190-sliders.js |
| polarCover | 15060 | 42 | — | 0190-sliders.js |
| overlapShare | 15102 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15142 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15173 | 1 | — | 0190-sliders.js |
| curveValue | 15174 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15195 | 23 | — | 0190-sliders.js |
| computeCurves | 15218 | 12 | — | 0190-sliders.js |
| curvesBox | 15231 | 8 | — | 0190-sliders.js |
| drawCurves | 15239 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15259 | 10 | — | 0190-sliders.js |
| openPlot | 15269 | 213 | — | 0190-sliders.js |
| openPlotWith | 15490 | 30 | — | 0190-sliders.js |
| askEngine | 15525 | 4 | — | 0190-sliders.js |
| askNumber | 15534 | 4 | — | 0190-sliders.js |
| askText | 15540 | 1 | — | 0190-sliders.js |
| withoutC | 15544 | 8 | — | 0190-sliders.js |
| applyPending | 15553 | 45 | — | 0190-sliders.js |
| compute | 15612 | 100 | — | 0190-sliders.js |
| autoView | 15712 | 58 | — | 0190-sliders.js |
| ctlRoom | 15771 | 4 | — | 0190-sliders.js |
| withoutRoom | 15776 | 5 | — | 0190-sliders.js |
| gifRoom | 15782 | 5 | — | 0190-sliders.js |
| niceStep | 15787 | 6 | — | 0190-sliders.js |
| fmt | 15794 | 7 | — | 0190-sliders.js |
| gridValues | 15803 | 8 | — | 0190-sliders.js |
| viewOk | 15812 | 4 | — | 0190-sliders.js |
| draw | 15816 | 108 | — | 0190-sliders.js |
| gripX | 15926 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15927 | 28 | — | 0190-sliders.js |
| shortValue | 15957 | 10 | — | 0190-sliders.js |
| zoom | 15967 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15998 | 134 | — | 0190-sliders.js |
| showPoint | 16132 | 22 | — | 0190-sliders.js |
| setItems | 16155 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16187 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16235 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16236 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16241 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16260 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16264 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16265 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16280 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16309 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16323 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16348 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16411 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16417 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16423 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16435 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16449 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16455 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16464 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16490 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16508 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16532 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16544 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16566 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16586 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16609 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16619 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16633 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16661 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16667 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16691 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16711 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16734 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16740 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16748 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16770 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16801 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16807 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16817 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16849 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16869 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16871 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16881 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16899 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16907 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16916 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16946 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16958 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16971 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16973 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16978 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16984 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16985 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16987 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16988 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16995 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17005 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17013 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17065 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17086 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17091 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17099 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17114 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17146 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17215 | 65 | — | 0230-area.js |
| syncAreaBox | 17281 | 8 | — | 0230-area.js |
| setAreaOpen | 17291 | 11 | — | 0230-area.js |
| revToggled | 17304 | 11 | — | 0230-area.js |
| revFailed | 17323 | 6 | — | 0230-area.js |
| revLit | 17329 | 1 | — | 0230-area.js |
| revTo3d | 17330 | 25 | — | 0230-area.js |
| revHint | 17357 | 13 | — | 0230-area.js |
| revReady | 17372 | 7 | — | 0230-area.js |
| buildShapes | 17383 | 27 | — | 0230-area.js |
| buildShapes2d | 17410 | 1 | — | 0230-area.js |
| drawShape2d | 17413 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17425 | 23 | — | 0230-area.js |
| areaG | 17448 | 1 | — | 0230-area.js |
| areaTyped | 17452 | 1 | — | 0230-area.js |
| areaPairChanged | 17453 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17525 | 16 | — | 0230-area.js |
| findCrossings | 17545 | 52 | — | 0230-area.js |
| crossingsOver | 17600 | 12 | — | 0230-area.js |
| placeDigits | 17615 | 1 | — | 0230-area.js |
| short | 17616 | 1 | — | 0230-area.js |
| splitRoots | 17618 | 8 | — | 0230-area.js |
| computeArea | 17629 | 12 | — | 0230-area.js |
| areaNotDrawn | 17642 | 10 | — | 0230-area.js |
| areaKey | 17653 | 4 | — | 0230-area.js |
| showAreaMode | 17657 | 7 | — | 0230-area.js |
| setAreaMode | 17664 | 11 | — | 0230-area.js |
| revealArea | 17676 | 9 | — | 0230-area.js |
| computeAreaOnly | 17686 | 95 | — | 0230-area.js |
| seriesY | 17783 | 11 | — | 0230-area.js |
| drawArea | 17794 | 88 | — | 0230-area.js |
| fmtK | 17883 | 5 | — | 0230-area.js |
| revState | 17889 | 4 | — | 0230-area.js |
| revUndoable | 17893 | 12 | — | 0230-area.js |
| revRestore | 17905 | 7 | — | 0230-area.js |
| revOpen | 17913 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17932 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17933 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17935 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17940 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17952 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17955 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17968 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17983 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18032 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18039 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18046 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18057 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18080 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18101 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18115 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18125 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18129 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18184 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18186 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18332 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18359 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18450 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18596 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18628 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18641 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18657 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18658 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18660 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18672 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18685 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18692 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18696 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18707 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18913 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18930 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19096 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19114 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19117 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19141 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19161 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19168 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19193 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19206 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19272 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19385 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19420 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19433 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19463 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19485 | 1 | — | 0260-volume.js |
| shapeTo3d | 19487 | 7 | — | 0260-volume.js |
| buildVolume3d | 19494 | 147 | — | 0260-volume.js |
| volumeAuto | 19643 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19655 | 7 | — | 0260-volume.js |
| drawSphere | 19664 | 26 | — | 0260-volume.js |
| clearVolume | 19691 | 8 | — | 0260-volume.js |
| setVolumeShade | 19701 | 15 | — | 0260-volume.js |
| solidNow | 19724 | 7 | — | 0260-volume.js |
| showSolidValues | 19731 | 17 | — | 0260-volume.js |
| solidRefresh | 19749 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19754 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19761 | 30 | — | 0260-volume.js |
| volumeSetup | 19792 | 10 | — | 0260-volume.js |
| realRegion | 19812 | 10 | — | 0260-volume.js |
| findRealRegion | 19822 | 58 | — | 0260-volume.js |
| signChanges | 19881 | 9 | — | 0260-volume.js |
| polar | 19890 | 1 | — | 0260-volume.js |
| regionExpr | 19893 | 6 | — | 0260-volume.js |
| regionNumeric | 19901 | 10 | — | 0260-volume.js |
| regionDigits | 19912 | 1 | — | 0260-volume.js |
| regionExact | 19918 | 1 | — | 0260-volume.js |
| regionIntegral | 19921 | 8 | — | 0260-volume.js |
| aboutValue | 19930 | 1 | — | 0260-volume.js |
| computeVolume | 19933 | 32 | — | 0260-volume.js |
| encOffer | 19968 | 9 | — | 0260-volume.js |
| computeSurface | 19979 | 71 | — | 0260-volume.js |
| encD | 20073 | 1 | — | 0260-volume.js |
| encGrid | 20075 | 5 | — | 0260-volume.js |
| encParts | 20081 | 22 | — | 0260-volume.js |
| encEdge | 20105 | 14 | — | 0260-volume.js |
| nearSimples | 20120 | 12 | — | 0260-volume.js |
| nearSimple | 20132 | 1 | — | 0260-volume.js |
| shiftSq | 20134 | 1 | — | 0260-volume.js |
| encValues | 20136 | 1 | — | 0260-volume.js |
| encRound | 20138 | 39 | — | 0260-volume.js |
| encRect | 20179 | 33 | — | 0260-volume.js |
| encSum | 20214 | 28 | — | 0260-volume.js |
| encNumeric | 20244 | 6 | — | 0260-volume.js |
| encText | 20251 | 12 | — | 0260-volume.js |
| encExpr | 20265 | 13 | — | 0260-volume.js |
| encIntegral | 20280 | 20 | — | 0260-volume.js |
| encRegion | 20303 | 34 | — | 0260-volume.js |
| computeEnclosed | 20338 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20428 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20429 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20442 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20454 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20475 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20477 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20577 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20650 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20667 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20667 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20669 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20677 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20692 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20700 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20706 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20741 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20751 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20763 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20847 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20853 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20862 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20943 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20952 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20977 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21008 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21074 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21094 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21107 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21118 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21119 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21125 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21183 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21184 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21184 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21185 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21186 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21187 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21188 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21225 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21239 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21240 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21246 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21270 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21279 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21314 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21321 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21324 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21331 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21349 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21356 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21384 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21390 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21391 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21581 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21594 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21644 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21652 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21668 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21702 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21720 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21721 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21728 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21734 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21746 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21751 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21766 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21785 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21806 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21856 | 10 | — | 0290-3d-plot-1.js |
| labText | 21867 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21870 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21871 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21882 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21897 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21902 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21921 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21936 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21965 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21967 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21969 | 1 | — | 0290-3d-plot-1.js |
| digits | 21971 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21981 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21985 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21992 | 29 | — | 0290-3d-plot-1.js |
| digText | 22022 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22031 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22033 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22035 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22039 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22051 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22131 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22140 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22156 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22163 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22338 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22365 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22394 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22415 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22427 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22440 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22453 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22511 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22514 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22543 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22621 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22652 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22693 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22738 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22745 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22751 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22760 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22765 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22771 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22772 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22773 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22777 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22778 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22779 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22787 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22839 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22863 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22920 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22950 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22983 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23007 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23014 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23073 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23080 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23291 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23310 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23353 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23356 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23357 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23359 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23363 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23369 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23484 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23533 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23553 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23688 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23701 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23758 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23879 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24044 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24087 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24288 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24309 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24311 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24322 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24341 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24372 | 1 | — | 0310-3d-plot-3.js |
| pp | 24374 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24377 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24384 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24394 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24401 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24439 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24479 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24487 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24494 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24524 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24526 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24533 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24550 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24564 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24639 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24754 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24824 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24853 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24906 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24931 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24990 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25002 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25254 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25258 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26047 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26060 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26081 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26112 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26332 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26333 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26335 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26344 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26345 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26349 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26357 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26358 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26364 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26375 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26376 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26389 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26422 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26436 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26456 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26478 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26501 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26521 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26538 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26543 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26549 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26563 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26564 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26589 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26615 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26629 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26654 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26664 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26674 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26701 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27248 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27254 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27258 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27259 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27260 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27266 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27285 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27343 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27347 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27353 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27361 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27374 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27588 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27645 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27648 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27651 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27652 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27653 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27679 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27686 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27698 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27707 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27727 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27750 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27756 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27760 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27779 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27817 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27861 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27895 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27897 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27898 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27904 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27906 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27918 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27931 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27943 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27954 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27973 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27986 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28008 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28015 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28027 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28032 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28077 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28105 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28120 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28168 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28416 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28441 | 14 | — | 0380-user-definitions.js |
| noteNames | 28456 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28475 | 8 | — | 0380-user-definitions.js |
| noArgument | 28484 | 1 | — | 0380-user-definitions.js |
| savedForm | 28486 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28491 | 30 | — | 0380-user-definitions.js |
| renameDef | 28525 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28536 | 5 | — | 0380-user-definitions.js |
| defsNow | 28592 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28598 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28614 | 1 | — | 0380-user-definitions.js |
| openDefs | 28615 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28770 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28778 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28797 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28832 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28843 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28844 | 5 | — | 0400-history-search-selection.js |
| againFor | 28852 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28859 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28866 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28876 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28880 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28928 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28940 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28961 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28973 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28986 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28999 | 1 | — | 0400-history-search-selection.js |
| selParts | 29003 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29012 | 46 | — | 0400-history-search-selection.js |
| selKey | 29063 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29064 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29091 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29120 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29128 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29157 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29164 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29178 | 15 | — | 0400-history-search-selection.js |
| putSum | 29194 | 37 | — | 0400-history-search-selection.js |
| selMore | 29231 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29269 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29274 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29286 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29287 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29303 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29312 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29350 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29364 | 7 | — | 0410-memory-keys.js |
| showMemory | 29371 | 12 | — | 0410-memory-keys.js |
| memOp | 29389 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29409 | 1 | — | 0410-memory-keys.js |
| memRecall | 29418 | 3 | — | 0410-memory-keys.js |
| memAdd | 29423 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29497 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29502 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29517 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29535 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29550 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29567 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29572 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29589 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29599 | 5 | — | 0420-what-is-new.js |
| CARDS | 29606 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29617 | 5 | — | 0420-what-is-new.js |
| closeNews | 29624 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29625 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29669 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29692 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29693 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29696 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29707 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29709 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29737 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29743 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29751 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29756 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29766 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29816 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29818 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29834 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29844 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29854 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29862 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29864 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29885 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29907 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29925 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29934 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29951 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29954 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29960 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29969 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29979 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29990 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30015 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30019 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30026 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30047 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30048 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30062 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30068 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30074 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30089 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30193 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30200 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30228 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30234 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30243 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30250 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30257 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30263 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30268 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30273 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30274 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30275 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30284 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30289 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30300 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30307 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30331 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30334 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30348 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30349 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30358 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30389 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30399 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30404 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30407 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30410 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30414 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30425 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30444 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30703 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30720 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30722 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30730 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30734 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30741 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30750 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30757 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30764 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30787 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30788 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30794 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30798 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30810 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30824 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30888 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30921 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30922 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31011 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31028 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31033 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31039 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31077 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31079 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31081 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31084 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31091 | 1 | — | 0440-everyday-calculations.js |
| grown | 31094 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31099 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31213 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31215 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31255 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31262 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31264 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31265 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31269 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31271 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31274 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31278 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31278 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31280 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31281 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31282 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31284 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31286 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31299 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31303 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31304 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31308 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31368 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31376 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31383 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31398 | 64 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31463 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31562 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31636 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31687 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31764 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31808 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31818 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31880 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31887 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31889 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31909 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31910 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31911 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31913 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31916 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31917 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31963 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31978 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31982 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31988 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31994 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32041 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32057 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32059 | 5 | — | 0460-statistics-1.js |
| statNum | 32065 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32080 | 5 | — | 0460-statistics-1.js |
| statVal | 32089 | 4 | — | 0460-statistics-1.js |
| statPlain | 32101 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32112 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32124 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32136 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32149 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32156 | 4 | — | 0460-statistics-1.js |
| statMedian | 32166 | 1 | — | 0460-statistics-1.js |
| statSum | 32170 | 5 | — | 0460-statistics-1.js |
| statDevs | 32177 | 4 | — | 0460-statistics-1.js |
| statOne | 32182 | 17 | — | 0460-statistics-1.js |
| allSame | 32202 | 1 | — | 0460-statistics-1.js |
| statLine | 32205 | 17 | — | 0460-statistics-1.js |
| statR2 | 32225 | 9 | — | 0460-statistics-1.js |
| statModels | 32235 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32360 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32374 | 1 | — | 0460-statistics-1.js |
| notePut | 32375 | 1 | — | 0460-statistics-1.js |
| noteSum | 32376 | 1 | — | 0460-statistics-1.js |
| cellPut | 32379 | 1 | — | 0460-statistics-1.js |
| cellSum | 32380 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32381 | 21 | — | 0460-statistics-1.js |
| slipKey | 32430 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32432 | 155 | — | 0460-statistics-1.js |
| importDecode | 32604 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32622 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32643 | 7 | — | 0460-statistics-1.js |
| importParse | 32651 | 33 | — | 0460-statistics-1.js |
| importFailText | 32684 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32698 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32713 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32789 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32813 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32819 | 2 | — | 0460-statistics-1.js |
| noteWord | 32823 | 1 | — | 0460-statistics-1.js |
| noteUses | 32825 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32839 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33552 | 9 | — | 0470-statistics-2.js |
| DISTS | 33562 | 7 | — | 0470-statistics-2.js |
| distCheck | 33571 | 7 | — | 0470-statistics-2.js |
| distPdf | 33579 | 14 | — | 0470-statistics-2.js |
| distMoments | 33614 | 7 | — | 0470-statistics-2.js |
| distRange | 33621 | 8 | — | 0470-statistics-2.js |
| distExpr | 33635 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33650 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33670 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33713 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33741 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33757 | 8 | — | 0470-statistics-2.js |
| tickNum | 33765 | 1 | — | 0470-statistics-2.js |
| binStep | 33769 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33780 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33782 | 1 | — | 0470-statistics-2.js |
| statsNow | 33788 | 1 | — | 0470-statistics-2.js |
| statsWith | 33795 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33807 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33830 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33844 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34600 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34606 | 5 | — | 0470-statistics-2.js |
| unitKind | 34624 | 1 | — | 0470-statistics-2.js |
| convUnits | 34627 | 1 | — | 0470-statistics-2.js |
| unitShort | 34629 | 1 | — | 0470-statistics-2.js |
| unitName | 34631 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34633 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34634 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34636 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34638 | 4 | — | 0470-statistics-2.js |
| plainText | 34648 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34650 | 6 | — | 0470-statistics-2.js |
| currencySign | 34657 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34664 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34670 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34672 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34675 | 1 | — | 0470-statistics-2.js |
| unitParts | 34677 | 13 | — | 0470-statistics-2.js |
| unitWords | 34691 | 1 | — | 0470-statistics-2.js |
| unitFind | 34693 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34715 | 33 | — | 0470-statistics-2.js |
| openConverter | 34750 | 5 | — | 0470-statistics-2.js |
| convertPane | 34762 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34769 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35233 | 7 | — | 0480-tools-1.js |
| toolTexts | 35245 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35258 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35267 | 4 | — | 0480-tools-1.js |
| toolMoment | 35276 | 1 | — | 0480-tools-1.js |
| toolCopy | 35277 | 1 | — | 0480-tools-1.js |
| toolKeep | 35278 | 1 | — | 0480-tools-1.js |
| toolMemo | 35280 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35281 | 1 | — | 0480-tools-1.js |
| itApi | 35282 | 8 | — | 0480-tools-1.js |
| loadCAD | 35291 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35297 | 4 | — | 0480-tools-1.js |
| cadApi | 35301 | 12 | — | 0480-tools-1.js |
| openCAD | 35313 | 4 | — | 0480-tools-1.js |
| pickCad | 35319 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35344 | 8 | — | 0480-tools-1.js |
| cadArrived | 35352 | 26 | — | 0480-tools-1.js |
| loadAR | 35379 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35382 | 4 | — | 0480-tools-1.js |
| arApi | 35388 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35395 | 3 | — | 0480-tools-1.js |
| loadTech | 35401 | 4 | — | 0480-tools-1.js |
| jsonOf | 35405 | 1 | — | 0480-tools-1.js |
| techApi | 35406 | 23 | — | 0480-tools-1.js |
| openTech | 35429 | 3 | — | 0480-tools-1.js |
| openToolLine | 35433 | 1 | — | 0480-tools-1.js |
| itKindOf | 35438 | 17 | — | 0480-tools-1.js |
| itWork | 35455 | 4 | — | 0480-tools-1.js |
| itPreview | 35460 | 8 | — | 0480-tools-1.js |
| itCommit | 35469 | 13 | — | 0480-tools-1.js |
| updateItBand | 35485 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35501 | 3 | — | 0480-tools-1.js |
| useTool | 35504 | 12 | — | 0480-tools-1.js |
| toolRow | 35516 | 5 | — | 0480-tools-1.js |
| openTools | 35522 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35592 | 2 | — | 0480-tools-1.js |
| PV | 35595 | 23 | — | 0480-tools-1.js |
| PHYS | 35620 | 146 | — | 0480-tools-1.js |
| typedSig | 35768 | 8 | — | 0480-tools-1.js |
| sigRound | 35780 | 17 | — | 0480-tools-1.js |
| unitShow | 35798 | 1 | — | 0480-tools-1.js |
| supNum | 35799 | 1 | — | 0480-tools-1.js |
| unitDim | 35802 | 8 | — | 0480-tools-1.js |
| closedExpr | 35813 | 1 | — | 0480-tools-1.js |
| physValue | 35814 | 16 | — | 0480-tools-1.js |
| physParse | 35831 | 6 | — | 0480-tools-1.js |
| physAsk | 35850 | 1 | — | 0480-tools-1.js |
| physGate | 35852 | 25 | — | 0480-tools-1.js |
| physSolve | 35877 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35929 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36126 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36127 | 1 | — | 0480-tools-1.js |
| prRng | 36130 | 5 | — | 0480-tools-1.js |
| prGcd | 36135 | 1 | — | 0480-tools-1.js |
| prQ | 36136 | 1 | — | 0480-tools-1.js |
| prQtext | 36137 | 1 | — | 0480-tools-1.js |
| prPoly | 36140 | 9 | — | 0480-tools-1.js |
| prMake | 36150 | 75 | — | 0480-tools-1.js |
| prSteps | 36226 | 1 | — | 0480-tools-1.js |
| prAsk | 36227 | 6 | — | 0480-tools-1.js |
| prAnswer | 36234 | 8 | — | 0480-tools-1.js |
| prParts | 36243 | 7 | — | 0480-tools-1.js |
| prJudge | 36251 | 23 | — | 0480-tools-1.js |
| prHint | 36275 | 11 | — | 0480-tools-1.js |
| prRedo | 36286 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36287 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36288 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36292 | 2 | — | 0480-tools-1.js |
| prIsIT | 36294 | 1 | — | 0480-tools-1.js |
| prSub | 36295 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36296 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36297 | 76 | — | 0480-tools-1.js |
| prAskIT | 36373 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36399 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36411 | 18 | — | 0480-tools-1.js |
| prHintIT | 36430 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36458 | 32 | — | 0480-tools-1.js |
| itGoName | 36606 | 6 | — | 0490-tools-2.js |
| itGo | 36612 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36617 | 23 | — | 0490-tools-2.js |
| openITIndex | 36640 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36654 | 13 | — | 0490-tools-2.js |
| prPrint | 36667 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36677 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36787 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36871 | 1 | — | 0490-tools-2.js |
| cardOf | 36880 | 1 | — | 0490-tools-2.js |
| levelName | 36881 | 1 | — | 0490-tools-2.js |
| openLearn | 36882 | 31 | — | 0490-tools-2.js |
| cardGraph | 36914 | 37 | — | 0490-tools-2.js |
| cardExample | 36955 | 18 | — | 0490-tools-2.js |
| cardSection | 36973 | 1 | — | 0490-tools-2.js |
| symLearned | 36990 | 1 | — | 0490-tools-2.js |
| symDictInto | 36991 | 25 | — | 0490-tools-2.js |
| symExample | 37020 | 7 | — | 0490-tools-2.js |
| symSlider | 37028 | 28 | — | 0490-tools-2.js |
| openSymCard | 37057 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37084 | 33 | — | 0490-tools-2.js |
| openCard | 37118 | 35 | — | 0490-tools-2.js |
| autoArgs | 37154 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37155 | 27 | — | 0490-tools-2.js |
| keyWhere | 37186 | 8 | — | 0490-tools-2.js |
| howShown | 37194 | 1 | — | 0490-tools-2.js |
| howGo | 37195 | 1 | — | 0490-tools-2.js |
| howRow | 37196 | 9 | — | 0490-tools-2.js |
| cardForLine | 37206 | 24 | — | 0490-tools-2.js |
| cardKeys | 37231 | 1 | — | 0490-tools-2.js |
| cardHow | 37236 | 7 | — | 0490-tools-2.js |
| lsE | 37244 | 1 | — | 0490-tools-2.js |
| lsS | 37245 | 1 | — | 0490-tools-2.js |
| ownText | 37247 | 1 | — | 0490-tools-2.js |
| lessonFill | 37258 | 10 | — | 0490-tools-2.js |
| prHow | 37270 | 1 | — | 0490-tools-2.js |
| unitSheet | 37273 | 10 | — | 0490-tools-2.js |
| newestLine | 37286 | 1 | — | 0490-tools-2.js |
| openToolId | 37287 | 1 | — | 0490-tools-2.js |
| open3dTry | 37289 | 7 | — | 0490-tools-2.js |
| needLine | 37296 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37297 | 36 | — | 0490-tools-2.js |
| openAppCard | 37333 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37352 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37357 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37365 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37375 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37409 | 8 | — | 0500-lists.js |
| openLists | 37417 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37441 | 2 | — | 0510-result-actions.js |
| copyActs | 37443 | 1 | — | 0510-result-actions.js |
| valueSheet | 37444 | 6 | — | 0510-result-actions.js |
| resultSheet | 37458 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37471 | 7 | — | 0510-result-actions.js |
| keepResult | 37486 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37496 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37680 | 24 | — | 0520-settings.js |
| openSettings | 37704 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37913 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37955 | 1 | — | 0520-settings.js |
| updateChips | 37956 | 12 | — | 0520-settings.js |
| fitBar | 37976 | 6 | — | 0520-settings.js |
| fitEntry | 38002 | 33 | — | 0520-settings.js |
| fieldInSight | 38037 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38047 | 10 | — | 0520-settings.js |
| precisionOther | 38058 | 6 | — | 0520-settings.js |
| cycle | 38064 | 7 | — | 0520-settings.js |
| quickNow | 38075 | 1 | — | 0520-settings.js |
| quickSheet | 38076 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38098 | 6 | — | 0520-settings.js |
| saveSettings | 38109 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38127 | 5 | — | 0530-about.js |
| shareApp | 38133 | 6 | — | 0530-about.js |
| sendFeedback | 38141 | 9 | — | 0530-about.js |
| openAbout | 38150 | 53 | — | 0530-about.js |
| loadLicenses | 38204 | 10 | — | 0530-about.js |
| openLicenses | 38214 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38243 | 1 | — | 0540-pro.js |
| proPrompt | 38249 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38286 | 5 | — | 0540-pro.js |
| openTerms | 38294 | 1 | — | 0540-pro.js |
| cautionLine | 38300 | 4 | — | 0540-pro.js |
| joinSentences | 38305 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38310 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38322 | 1 | — | 0540-pro.js |
| PRO_LINE | 38324 | 24 | — | 0540-pro.js |
| PRO_INFO | 38349 | 32 | — | 0540-pro.js |
| proFeatures | 38385 | 7 | — | 0540-pro.js |
| proIco | 38415 | 6 | — | 0540-pro.js |
| freeFeatures | 38422 | 6 | — | 0540-pro.js |
| openPro | 38428 | 7 | — | 0540-pro.js |
| proStrip | 38439 | 18 | — | 0540-pro.js |
| fillPro | 38457 | 78 | — | 0540-pro.js |
| buyPro | 38535 | 4 | — | 0540-pro.js |
| restorePro | 38539 | 5 | — | 0540-pro.js |
| proChanged | 38545 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38561 | 30 | — | 0550-export.js |
| plainNumber | 38596 | 4 | — | 0550-export.js |
| clearHistImport | 38608 | 4 | histImport | 0550-export.js |
| importHistory | 38612 | 6 | histImport | 0550-export.js |
| csvContext | 38633 | 6 | — | 0550-export.js |
| readContext | 38639 | 13 | — | 0550-export.js |
| mapSnapshot | 38652 | 1 | — | 0550-export.js |
| fitFormOk | 38657 | 1 | — | 0550-export.js |
| histArith | 38658 | 1 | — | 0550-export.js |
| histValueOk | 38659 | 1 | — | 0550-export.js |
| saysExact | 38662 | 1 | — | 0550-export.js |
| keptValueOk | 38663 | 1 | — | 0550-export.js |
| histDec | 38671 | 1 | — | 0550-export.js |
| histValueCell | 38690 | 1 | — | 0550-export.js |
| histSolFits | 38693 | 9 | — | 0550-export.js |
| histValueFits | 38705 | 21 | — | 0550-export.js |
| histToolFromFile | 38730 | 15 | — | 0550-export.js |
| exprForm | 38749 | 1 | — | 0550-export.js |
| histKeyExpr | 38750 | 1 | — | 0550-export.js |
| histFromComma | 38752 | 7 | — | 0550-export.js |
| histFromFile | 38763 | 6 | — | 0550-export.js |
| histExprFromFile | 38772 | 4 | — | 0550-export.js |
| histMinute | 38778 | 1 | — | 0550-export.js |
| histFileSame | 38791 | 23 | — | 0550-export.js |
| histAnswerKey | 38817 | 6 | — | 0550-export.js |
| histSameLine | 38826 | 2 | — | 0550-export.js |
| renumberRead | 38832 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38847 | 6 | — | 0550-export.js |
| parseHistoryFile | 38854 | 102 | — | 0550-export.js |
| histCsvKey | 38982 | 1 | — | 0550-export.js |
| readHistoryFile | 38991 | 85 | histPinned | 0550-export.js |
| historyFileText | 39080 | 1 | — | 0550-export.js |
| exportHistory | 39083 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39107 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39112 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39120 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39130 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39136 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39145 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39163 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39193 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39216 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39228 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39239 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39280 | 7 | — | 0570-back-pause.js |
| resetKeys | 39291 | 5 | — | 0570-back-pause.js |
| resetSheet | 39296 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39321 | 12 | — | 0570-back-pause.js |
| undoReady | 39335 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39339 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39341 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39344 | 7 | — | 0570-back-pause.js |
| resetAll | 39351 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39381 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39390 | 23 | — | 0570-back-pause.js |
| defsOf | 39413 | 1 | — | 0570-back-pause.js |
| namesGone | 39415 | 10 | — | 0570-back-pause.js |
| putBackLater | 39428 | 7 | — | 0570-back-pause.js |
| lostSheet | 39437 | 10 | — | 0570-back-pause.js |
| resetUndo | 39447 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39508 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39517 | 4 | — | 0570-back-pause.js |
| plainObj | 39521 | 1 | — | 0570-back-pause.js |
| keptInner | 39523 | 1 | — | 0570-back-pause.js |
| nameOk | 39525 | 1 | — | 0570-back-pause.js |
| textOk | 39526 | 1 | — | 0570-back-pause.js |
| defVarOk | 39527 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39528 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39531 | 2 | — | 0570-back-pause.js |
| backupValue | 39534 | 57 | — | 0570-back-pause.js |
| backupCheck | 39594 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39643 | 4 | — | 0570-back-pause.js |
| utf8Size | 39668 | 10 | — | 0570-back-pause.js |
| megabytes | 39678 | 1 | — | 0570-back-pause.js |
| groupedInt | 39679 | 1 | — | 0570-back-pause.js |
| backupOver | 39681 | 35 | — | 0570-back-pause.js |
| backupData | 39717 | 24 | — | 0570-back-pause.js |
| backupExport | 39741 | 31 | — | 0570-back-pause.js |
| backupSaved | 39773 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39787 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39805 | 13 | — | 0570-back-pause.js |
| backupArrived | 39819 | 7 | — | 0570-back-pause.js |
| backupSheet | 39827 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39857 | 1 | — | 0570-back-pause.js |
| defineEach | 39859 | 13 | — | 0570-back-pause.js |
| backupApply | 39872 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39923 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39924 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39957 | 3 | — | 0580-boot.js |
| activeSkin | 39960 | 1 | — | 0580-boot.js |
| skinFace | 39962 | 6 | — | 0580-boot.js |
| openSettingAt | 39969 | 8 | — | 0580-boot.js |
| openThemes | 39978 | 5 | — | 0580-boot.js |
| closeSkinTip | 39988 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39989 | 21 | skinTip | 0580-boot.js |
| tellBars | 40013 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40023 | 7 | — | 0580-boot.js |
| addKeyHint | 40031 | 4 | — | 0580-boot.js |
| syncKeyHints | 40035 | 6 | — | 0580-boot.js |
| fitKeyHints | 40043 | 13 | — | 0580-boot.js |
| applyTheme | 40057 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40088 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40113 | 18 | — | 0580-boot.js |
| chooseLanguage | 40134 | 5 | — | 0580-boot.js |
| langAutoLabel | 40140 | 5 | — | 0580-boot.js |
| langAutoNote | 40145 | 1 | — | 0580-boot.js |
| setLanguage | 40146 | 27 | — | 0580-boot.js |
| laterScript | 40202 | 23 | — | 0580-boot.js |
| holdTaps | 40227 | 18 | — | 0580-boot.js |
| readKatex | 40246 | 19 | — | 0580-boot.js |
| wordsMoved | 40269 | 7 | — | 0580-boot.js |
| afterStart | 40276 | 1 | — | 0580-boot.js |
| boot | 40277 | 38 | — | 0580-boot.js |
| startEngine | 40317 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40319 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40366 | 7 | — | 0580-boot.js |
