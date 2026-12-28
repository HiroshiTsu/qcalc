# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,411、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24813 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32992 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32010 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26233 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5793 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33915 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24557 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27688 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29813 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14883 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36772 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18265 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26903 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23642 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9767 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20948 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35063 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22635 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21720 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18488 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12285 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23434 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31603 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28117 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19052 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34758 | 146 | tools | 0480-tools-1.js |
| revShells | 17744 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18008 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5089 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15587 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12455 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1909 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2904 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1730 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11509 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1916 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2409 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28298 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8882 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2871 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28411 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31882 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1913 | 57 | 2 | keepLine, releaseKept |
| histSel | 1890 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1918 | 8 | 2 | liveCell, liveCellOff |
| page | 2200 | 8 | 2 | setPage, settingsChanged |
| sugData | 13623 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1892 | 5 | 2 | memAdd, memOp |
| backupTip | 38971 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1890 | 4 | 2 | closeNews, showNews |
| fromBand | 1919 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5715 | 4 | 2 | commit, commitWork |
| stopping | 5715 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39036 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1890 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1918 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1989 | 2 | 2 | autoFold, foldKeys |
| refitT | 885 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 969 | 1 | 2 | openSettings, saveSettings |
| livePending | 1917 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3634 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5715 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12944 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13623 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37665 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38279 | 1 | 2 | fileSaved, saveText |
| S | 934 | 81 | 1 | openSettings |
| NF | 1001 | 46 | 1 | applyNumFmt |
| commaMode | 1001 | 30 | 1 | applyNumFmt |
| engineReady | 3634 | 12 | 1 | startEngine |
| ansNos | 1748 | 10 | 1 | setAnsNos |
| PRO | 1288 | 6 | 1 | proChanged |
| dualKeys | 2409 | 6 | 1 | applyDualKeys |
| keysFolded | 2453 | 6 | 1 | foldKeys |
| rpnKeys | 2364 | 5 | 1 | buildKeypad |
| histTouching | 1932 | 4 | 1 | histTouchEnd |
| digitsSeen | 29229 | 4 | 1 | digitsMark |
| histReveal | 1922 | 3 | 1 | revealHistLine |
| pinch | 2049 | 3 | 1 | bindPinch |
| engineName | 37177 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1917 | 2 | 1 | showPreview |
| progEl | 2581 | 2 | 1 | progBand |
| rpnEl | 2781 | 2 | 1 | rpnPaint |
| previewTimer | 3634 | 2 | 1 | exprChanged |
| busyTimer | 5715 | 2 | 1 | commitWork |
| flashTimer | 6086 | 2 | 1 | flashRecorded |
| iRad | 15998 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 863 | 1 | — | 0040-settings.js |
| clampText | 864 | 1 | — | 0040-settings.js |
| textFactor | 865 | 1 | — | 0040-settings.js |
| textScale | 866 | 1 | — | 0040-settings.js |
| histScale | 867 | 1 | — | 0040-settings.js |
| wrapMode | 875 | 1 | — | 0040-settings.js |
| wrapChars | 876 | 1 | — | 0040-settings.js |
| applyWrap | 877 | 5 | — | 0040-settings.js |
| applyTextSize | 886 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 902 | 5 | refitT | 0040-settings.js |
| setTextFactor | 909 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 983 | 4 | — | 0050-number-format.js |
| localeFormat | 990 | 11 | — | 0050-number-format.js |
| groupLike | 1008 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1023 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1063 | 14 | — | 0050-number-format.js |
| isDigit | 1077 | 1 | — | 0050-number-format.js |
| ungroupDots | 1083 | 5 | — | 0050-number-format.js |
| unApart | 1091 | 1 | — | 0050-number-format.js |
| toInternal | 1092 | 12 | — | 0050-number-format.js |
| basedPoint | 1105 | 1 | — | 0050-number-format.js |
| toDisplay | 1110 | 1 | — | 0050-number-format.js |
| answerDisplay | 1112 | 1 | — | 0050-number-format.js |
| withSigns | 1113 | 7 | — | 0050-number-format.js |
| displayed | 1120 | 8 | — | 0050-number-format.js |
| mathSource | 1145 | 13 | — | 0050-number-format.js |
| commaMath | 1159 | 17 | — | 0050-number-format.js |
| decSign | 1177 | 1 | — | 0050-number-format.js |
| digitSpaces | 1189 | 27 | — | 0050-number-format.js |
| groupedRun | 1219 | 11 | — | 0050-number-format.js |
| barsProblem | 1233 | 5 | — | 0050-number-format.js |
| formatProblem | 1239 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1289 | 8 | — | 0060-pro.js |
| proOffered | 1297 | 1 | — | 0060-pro.js |
| hasPro | 1298 | 1 | — | 0060-pro.js |
| proGate | 1369 | 6 | — | 0060-pro.js |
| maxPrecision | 1375 | 1 | — | 0060-pro.js |
| try3dLeft | 1385 | 4 | — | 0060-pro.js |
| can3d | 1389 | 1 | — | 0060-pro.js |
| may3d | 1391 | 1 | — | 0060-pro.js |
| open3dOk | 1393 | 6 | — | 0060-pro.js |
| startTry3d | 1399 | 6 | — | 0060-pro.js |
| endTry3d | 1406 | 7 | — | 0060-pro.js |
| showTry3d | 1413 | 1 | — | 0060-pro.js |
| trycadLeft | 1418 | 1 | — | 0060-pro.js |
| trycadMark | 1422 | 1 | — | 0060-pro.js |
| trycadWasOn | 1423 | 1 | — | 0060-pro.js |
| cadOk | 1424 | 12 | — | 0060-pro.js |
| endTrycad | 1436 | 6 | — | 0060-pro.js |
| left3d | 1444 | 6 | — | 0060-pro.js |
| reviewApi | 1474 | 4 | — | 0060-pro.js |
| reviewRec | 1478 | 1 | — | 0060-pro.js |
| installTime | 1486 | 6 | — | 0060-pro.js |
| reviewWhy | 1493 | 22 | — | 0060-pro.js |
| reviewMoment | 1516 | 6 | — | 0060-pro.js |
| askReview | 1522 | 6 | — | 0060-pro.js |
| reviewNote | 1528 | 1 | — | 0060-pro.js |
| noteUse | 1534 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1539 | 9 | — | 0060-pro.js |
| reviewDone | 1549 | 7 | — | 0060-pro.js |
| decimalsOnly | 1563 | 1 | — | 0060-pro.js |
| withFraction | 1565 | 1 | — | 0060-pro.js |
| optsFor | 1566 | 4 | — | 0060-pro.js |
| addNotes | 1573 | 4 | — | 0060-pro.js |
| exactBeside | 1580 | 4 | — | 0060-pro.js |
| plainerForms | 1584 | 19 | — | 0060-pro.js |
| engineOpts | 1603 | 7 | — | 0060-pro.js |
| timeLimit | 1635 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1653 | 14 | — | 0070-history.js |
| histLineCheck | 1695 | 16 | — | 0070-history.js |
| validAnsNo | 1711 | 1 | — | 0070-history.js |
| histNoOf | 1729 | 1 | — | 0070-history.js |
| numberLines | 1732 | 6 | histNo | 0070-history.js |
| ansSkip | 1747 | 1 | — | 0070-history.js |
| setAnsNos | 1756 | 4 | ansNos | 0070-history.js |
| ansOf | 1762 | 13 | — | 0070-history.js |
| ansFollowHistory | 1777 | 9 | — | 0070-history.js |
| ansOfNow | 1787 | 7 | — | 0070-history.js |
| keepAsAns | 1796 | 15 | — | 0070-history.js |
| ansAgain | 1811 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1834 | 6 | — | 0070-history.js |
| ansNowAt | 1841 | 6 | — | 0070-history.js |
| toAsk | 1862 | 1 | — | 0070-history.js |
| askUses | 1863 | 16 | — | 0070-history.js |
| saveHistoryNow | 1880 | 1 | — | 0070-history.js |
| trimHistory | 1883 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1943 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1949 | 1 | — | 0080-elements-1.js |
| histUser | 1950 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1951 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1977 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1992 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2003 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2025 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2031 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2050 | 1 | — | 0080-elements-1.js |
| pinchApply | 2053 | 9 | — | 0080-elements-1.js |
| freezeLong | 2066 | 9 | — | 0080-elements-1.js |
| thawLong | 2075 | 1 | — | 0080-elements-1.js |
| bindPinch | 2076 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2186 | 1 | — | 0080-elements-1.js |
| makeKey | 2225 | 46 | — | 0080-elements-1.js |
| bindPress | 2274 | 25 | — | 0080-elements-1.js |
| openVarPop | 2302 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2314 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2320 | 1 | — | 0080-elements-1.js |
| symPage | 2324 | 23 | — | 0080-elements-1.js |
| symFields | 2348 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2365 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2411 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2434 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2435 | 12 | — | 0080-elements-1.js |
| foldKeys | 2454 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2470 | 35 | — | 0080-elements-1.js |
| setPage | 2505 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2518 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2531 | 9 | — | 0080-elements-1.js |
| progOn | 2551 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2552 | 4 | — | 0080-elements-1.js |
| progType | 2557 | 7 | — | 0080-elements-1.js |
| progInt | 2565 | 5 | — | 0080-elements-1.js |
| progParts | 2570 | 11 | — | 0080-elements-1.js |
| progBand | 2582 | 10 | progEl | 0080-elements-1.js |
| progSave | 2592 | 1 | — | 0080-elements-1.js |
| rpnClean | 2608 | 10 | — | 0080-elements-1.js |
| rpnItem | 2619 | 8 | — | 0080-elements-1.js |
| rpnLine | 2628 | 1 | — | 0080-elements-1.js |
| rpnFill | 2630 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2637 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2644 | 1 | — | 0080-elements-1.js |
| rpnSave | 2646 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2647 | 1 | — | 0080-elements-1.js |
| rpnKey | 2651 | 7 | — | 0080-elements-1.js |
| rpnArg | 2661 | 14 | — | 0080-elements-1.js |
| rpnWork | 2678 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2688 | 1 | — | 0080-elements-1.js |
| rpnTake | 2689 | 16 | — | 0080-elements-1.js |
| rpnOp | 2705 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2730 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2741 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2752 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2758 | 7 | — | 0080-elements-1.js |
| rpnShown | 2769 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2782 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2811 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2814 | 6 | — | 0080-elements-1.js |
| progRefresh | 2821 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2826 | 37 | — | 0080-elements-1.js |
| offerUndo | 2872 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2877 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2895 | 6 | — | 0080-elements-1.js |
| nfOpts | 2905 | 1 | — | 0080-elements-1.js |
| tgt | 2909 | 1 | — | 0080-elements-1.js |
| boxed | 2909 | 1 | — | 0080-elements-1.js |
| targetChanged | 2912 | 1 | — | 0080-elements-1.js |
| boxSelected | 2914 | 1 | — | 0080-elements-1.js |
| stepOver | 2916 | 1 | — | 0080-elements-1.js |
| insert | 2917 | 34 | — | 0080-elements-1.js |
| naturalKey | 2956 | 17 | — | 0080-elements-1.js |
| naturalMove | 2975 | 11 | — | 0080-elements-1.js |
| mlOn | 2994 | 1 | — | 0080-elements-1.js |
| mlSetup | 3005 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3036 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3038 | 1 | — | 0080-elements-1.js |
| mlFromField | 3042 | 22 | — | 0080-elements-1.js |
| mlPlain | 3064 | 5 | — | 0080-elements-1.js |
| mlChanged | 3071 | 9 | — | 0080-elements-1.js |
| mlText | 3080 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3081 | 2 | — | 0080-elements-1.js |
| mlWords | 3084 | 5 | — | 0080-elements-1.js |
| mlInsert | 3090 | 14 | — | 0080-elements-1.js |
| mlAction | 3105 | 8 | — | 0080-elements-1.js |
| action | 3113 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3203 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3322 | 14 | — | 0080-elements-1.js |
| autosize | 3336 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3358 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3365 | 15 | — | 0080-elements-1.js |
| revealX | 3380 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3403 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3438 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3439 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3475 | 1 | — | 0086-key-modes.js |
| kmParen | 3477 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3483 | 5 | — | 0086-key-modes.js |
| kmBuild | 3488 | 12 | — | 0086-key-modes.js |
| firstModes | 3501 | 5 | — | 0086-key-modes.js |
| kmTitle | 3506 | 1 | — | 0086-key-modes.js |
| kmChoose | 3507 | 5 | — | 0086-key-modes.js |
| kmSet | 3512 | 4 | — | 0086-key-modes.js |
| kmSync | 3517 | 23 | — | 0086-key-modes.js |
| kmLeave | 3541 | 1 | — | 0086-key-modes.js |
| focusExpr | 3542 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3556 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3575 | 9 | — | 0090-elements-2.js |
| givenExpr | 3591 | 33 | — | 0090-elements-2.js |
| normalizeField | 3624 | 7 | — | 0090-elements-2.js |
| noteField | 3641 | 9 | — | 0090-elements-2.js |
| stepField | 3650 | 13 | — | 0090-elements-2.js |
| syncTyping | 3665 | 1 | — | 0090-elements-2.js |
| exprChanged | 3666 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3687 | 1 | — | 0090-elements-2.js |
| asRead | 3688 | 1 | — | 0090-elements-2.js |
| treeProblem | 3690 | 23 | — | 0090-elements-2.js |
| isOpen | 3714 | 1 | — | 0090-elements-2.js |
| updateMathView | 3718 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3751 | 9 | — | 0090-elements-2.js |
| mathMarks | 3763 | 9 | — | 0090-elements-2.js |
| naturalSource | 3778 | 8 | — | 0090-elements-2.js |
| revealAt | 3786 | 10 | — | 0090-elements-2.js |
| revealIn | 3797 | 5 | — | 0090-elements-2.js |
| inputNotes | 3848 | 72 | — | 0090-elements-2.js |
| withNotes | 3922 | 10 | — | 0090-elements-2.js |
| previewFor | 3934 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3959 | 9 | — | 0090-elements-2.js |
| previewRefs | 3971 | 9 | — | 0090-elements-2.js |
| stopPreview | 3982 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3983 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4022 | 17 | — | 0090-elements-2.js |
| resultOf | 4041 | 1 | — | 0090-elements-2.js |
| shownText | 4042 | 6 | — | 0090-elements-2.js |
| displayResult | 4048 | 7 | — | 0090-elements-2.js |
| typedAgain | 4059 | 5 | — | 0090-elements-2.js |
| copyResultText | 4064 | 5 | — | 0090-elements-2.js |
| latexOf | 4072 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4106 | 20 | — | 0090-elements-2.js |
| ungroupText | 4128 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4134 | 4 | — | 0090-elements-2.js |
| resultText | 4138 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4149 | 40 | — | 0090-elements-2.js |
| supText | 4202 | 1 | — | 0090-elements-2.js |
| topApprox | 4204 | 13 | — | 0090-elements-2.js |
| answerWords | 4220 | 6 | — | 0090-elements-2.js |
| resultLines | 4227 | 7 | — | 0090-elements-2.js |
| hasUnits | 4235 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4243 | 7 | — | 0090-elements-2.js |
| numberNodes | 4253 | 41 | — | 0090-elements-2.js |
| plainInto | 4295 | 14 | — | 0090-elements-2.js |
| groupText | 4315 | 14 | — | 0090-elements-2.js |
| mathWords | 4333 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4397 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4428 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4465 | 7 | — | 0090-elements-2.js |
| showResult | 4472 | 20 | — | 0090-elements-2.js |
| showReply | 4492 | 1 | — | 0090-elements-2.js |
| fitLines | 4495 | 34 | — | 0090-elements-2.js |
| isMathWord | 4532 | 1 | — | 0090-elements-2.js |
| mathResult | 4535 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4746 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4747 | 6 | — | 0090-elements-2.js |
| argName | 4833 | 8 | — | 0090-elements-2.js |
| argNames | 4841 | 1 | — | 0090-elements-2.js |
| kindText | 4842 | 7 | — | 0090-elements-2.js |
| localMessage | 4851 | 16 | — | 0090-elements-2.js |
| sayable | 4875 | 1 | — | 0090-elements-2.js |
| POLE | 4876 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4877 | 1 | — | 0090-elements-2.js |
| typedCall | 4879 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4883 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4894 | 1 | — | 0100-giac-1.js |
| casKind | 4898 | 4 | — | 0100-giac-1.js |
| lateReply | 4902 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4904 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4917 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4918 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4928 | 7 | — | 0100-giac-1.js |
| casHint | 4936 | 13 | — | 0100-giac-1.js |
| casLoad | 4952 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4956 | 9 | — | 0100-giac-1.js |
| casFailText | 4967 | 1 | — | 0100-giac-1.js |
| casPlain | 4974 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4975 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4980 | 6 | — | 0100-giac-1.js |
| casChecks | 4989 | 1 | — | 0100-giac-1.js |
| casSame | 4990 | 1 | — | 0100-giac-1.js |
| casClose | 4990 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4991 | 1 | — | 0100-giac-1.js |
| casCheck | 4991 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4998 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5028 | 21 | — | 0100-giac-1.js |
| casAngled | 5054 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5060 | 16 | — | 0100-giac-1.js |
| casSigned | 5079 | 9 | — | 0100-giac-1.js |
| casTry | 5089 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5237 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5260 | 65 | — | 0100-giac-1.js |
| whyNone | 5326 | 6 | — | 0100-giac-1.js |
| topArgs | 5333 | 10 | — | 0100-giac-1.js |
| orderNote | 5345 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5348 | 1 | — | 0100-giac-1.js |
| engineForm | 5349 | 1 | — | 0100-giac-1.js |
| exactAgain | 5360 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5371 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5409 | 15 | — | 0100-giac-1.js |
| quantityName | 5424 | 1 | — | 0100-giac-1.js |
| dimText | 5426 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5438 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5448 | 11 | — | 0100-giac-1.js |
| targetOf | 5460 | 19 | — | 0100-giac-1.js |
| dimSum | 5480 | 1 | — | 0100-giac-1.js |
| powersOf | 5481 | 1 | — | 0100-giac-1.js |
| sourceOf | 5483 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5502 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5503 | 1 | — | 0100-giac-1.js |
| otherKind | 5504 | 1 | — | 0100-giac-1.js |
| nearKind | 5507 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5565 | 25 | — | 0100-giac-1.js |
| showPreview | 5598 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5610 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5611 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5612 | 39 | — | 0100-giac-1.js |
| inchHint | 5654 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5668 | 1 | — | 0100-giac-1.js |
| symbolNote | 5671 | 21 | — | 0100-giac-1.js |
| inNote | 5693 | 4 | — | 0100-giac-1.js |
| inchNote | 5697 | 10 | — | 0100-giac-1.js |
| cutMessage | 5708 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5730 | 1 | — | 0100-giac-1.js |
| fieldStep | 5731 | 1 | — | 0100-giac-1.js |
| later | 5732 | 1 | — | 0100-giac-1.js |
| waits | 5733 | 1 | — | 0100-giac-1.js |
| commit | 5754 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5773 | 5 | — | 0100-giac-1.js |
| unanswered | 5780 | 7 | — | 0100-giac-1.js |
| exactCame | 5790 | 3 | — | 0100-giac-1.js |
| commitWork | 5793 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6078 | 1 | — | 0100-giac-1.js |
| keptStale | 6079 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6083 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6087 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6097 | 12 | — | 0100-giac-1.js |
| keepLine | 6109 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6150 | 20 | — | 0100-giac-1.js |
| releaseKept | 6172 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6204 | 1 | — | 0100-giac-1.js |
| keptCut | 6211 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6262 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6287 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6320 | 16 | — | 0100-giac-1.js |
| definitionKept | 6338 | 23 | — | 0100-giac-1.js |
| definitionMade | 6361 | 11 | — | 0100-giac-1.js |
| setInput | 6372 | 12 | — | 0100-giac-1.js |
| hasAns | 6390 | 1 | — | 0110-giac-2.js |
| ansResolved | 6391 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6412 | 7 | — | 0110-giac-2.js |
| announce | 6444 | 7 | — | 0110-giac-2.js |
| formBoxes | 6477 | 1 | — | 0110-giac-2.js |
| cfRow | 6479 | 1 | — | 0110-giac-2.js |
| cfCol | 6480 | 1 | — | 0110-giac-2.js |
| cfOp | 6481 | 1 | — | 0110-giac-2.js |
| cfBig | 6482 | 1 | — | 0110-giac-2.js |
| cfT | 6483 | 1 | — | 0110-giac-2.js |
| cfLbl | 6484 | 1 | — | 0110-giac-2.js |
| textWidth | 6584 | 1 | — | 0110-giac-2.js |
| cfTeX | 6586 | 1 | — | 0110-giac-2.js |
| renderTeX | 6587 | 4 | — | 0110-giac-2.js |
| scanBox | 6595 | 11 | — | 0110-giac-2.js |
| boxText | 6607 | 5 | — | 0110-giac-2.js |
| asUnknown | 6615 | 5 | — | 0110-giac-2.js |
| formUnknown | 6623 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6625 | 9 | — | 0110-giac-2.js |
| formVar | 6635 | 5 | — | 0110-giac-2.js |
| formValue | 6640 | 10 | — | 0110-giac-2.js |
| eqNames | 6651 | 4 | — | 0110-giac-2.js |
| countEq | 6655 | 1 | — | 0110-giac-2.js |
| formProblems | 6657 | 36 | — | 0110-giac-2.js |
| formMissing | 6694 | 9 | — | 0110-giac-2.js |
| openForm | 6704 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6827 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6889 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6913 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6963 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6967 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7002 | 7 | — | 0110-giac-2.js |
| showCellPos | 7009 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7014 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7043 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7053 | 1 | — | 0110-giac-2.js |
| buildEquations | 7054 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7088 | 2 | — | 0110-giac-2.js |
| removeEquation | 7090 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7101 | 6 | — | 0110-giac-2.js |
| eqSide | 7108 | 5 | — | 0110-giac-2.js |
| solveExpr | 7113 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7127 | 4 | — | 0110-giac-2.js |
| closeForm | 7131 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7143 | 4 | — | 0110-giac-2.js |
| focusBox | 7150 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7159 | 11 | — | 0110-giac-2.js |
| formEnter | 7173 | 17 | — | 0110-giac-2.js |
| formChanged | 7190 | 68 | — | 0110-giac-2.js |
| revealResult | 7262 | 14 | — | 0110-giac-2.js |
| formInsert | 7277 | 17 | — | 0110-giac-2.js |
| formCalculate | 7294 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7327 | 8 | — | 0110-giac-2.js |
| formRestore | 7335 | 8 | — | 0110-giac-2.js |
| formRemember | 7344 | 19 | — | 0110-giac-2.js |
| keepDraft | 7366 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7371 | 5 | — | 0110-giac-2.js |
| formStep | 7377 | 14 | — | 0110-giac-2.js |
| formClear | 7391 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7402 | 23 | — | 0110-giac-2.js |
| matrixCells | 7426 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7436 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7449 | 8 | — | 0110-giac-2.js |
| tableIn | 7466 | 18 | — | 0110-giac-2.js |
| splitRow | 7484 | 1 | — | 0110-giac-2.js |
| pasteValue | 7500 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7508 | 10 | — | 0110-giac-2.js |
| pastedValues | 7519 | 7 | — | 0110-giac-2.js |
| pastedCells | 7527 | 8 | — | 0110-giac-2.js |
| pasteText | 7537 | 6 | — | 0110-giac-2.js |
| clipApi | 7546 | 1 | — | 0110-giac-2.js |
| clipShow | 7549 | 4 | — | 0110-giac-2.js |
| clipLook | 7553 | 8 | — | 0110-giac-2.js |
| clipPaste | 7561 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7574 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7643 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7652 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7681 | 27 | — | 0110-giac-2.js |
| parseBlock | 7709 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7723 | 21 | — | 0110-giac-2.js |
| formPaste | 7744 | 28 | — | 0110-giac-2.js |
| splitTop | 7774 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7785 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7828 | 9 | — | 0110-giac-2.js |
| hasX | 7843 | 1 | — | 0110-giac-2.js |
| r6 | 7844 | 1 | — | 0110-giac-2.js |
| eqVars | 7845 | 4 | — | 0110-giac-2.js |
| formGraphable | 7849 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7869 | 12 | — | 0110-giac-2.js |
| around | 7881 | 1 | — | 0110-giac-2.js |
| pairText | 7883 | 1 | — | 0110-giac-2.js |
| formGraph | 7884 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7968 | 11 | — | 0120-giac-3.js |
| plotSystem | 7980 | 15 | — | 0120-giac-3.js |
| matrixRows | 8006 | 15 | — | 0120-giac-3.js |
| graphRoute | 8021 | 39 | — | 0120-giac-3.js |
| graphOf | 8060 | 23 | — | 0120-giac-3.js |
| graphLabel | 8084 | 2 | — | 0120-giac-3.js |
| plottable | 8091 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8100 | 1 | — | 0120-giac-3.js |
| beforeClose | 8102 | 4 | — | 0120-giac-3.js |
| selectBox | 8108 | 17 | — | 0120-giac-3.js |
| firstPart | 8127 | 1 | — | 0120-giac-3.js |
| referenceParts | 8141 | 1 | — | 0120-giac-3.js |
| referenceText | 8142 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8143 | 1 | — | 0120-giac-3.js |
| lineRefs | 8145 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8146 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8173 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8195 | 1 | — | 0120-giac-3.js |
| asValue | 8198 | 1 | — | 0120-giac-3.js |
| refsPut | 8200 | 23 | — | 0120-giac-3.js |
| putAns | 8229 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8240 | 1 | — | 0120-giac-3.js |
| isOwnName | 8251 | 1 | — | 0120-giac-3.js |
| ansApart | 8252 | 1 | — | 0120-giac-3.js |
| ansFixed | 8253 | 12 | — | 0120-giac-3.js |
| ansNot | 8265 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8279 | 1 | — | 0120-giac-3.js |
| hasConstant | 8312 | 4 | — | 0120-giac-3.js |
| rowValue | 8317 | 9 | — | 0120-giac-3.js |
| wrapValue | 8331 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8334 | 7 | — | 0120-giac-3.js |
| roundHowText | 8342 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8348 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8354 | 1 | — | 0120-giac-3.js |
| sureZeros | 8359 | 5 | — | 0120-giac-3.js |
| farFrom | 8365 | 8 | — | 0120-giac-3.js |
| halfUlp | 8374 | 1 | — | 0120-giac-3.js |
| keptValue | 8382 | 11 | — | 0120-giac-3.js |
| applyUnc | 8395 | 1 | — | 0120-giac-3.js |
| settlePM | 8400 | 1 | — | 0120-giac-3.js |
| settleUnc | 8405 | 24 | — | 0120-giac-3.js |
| pmRight | 8446 | 1 | — | 0120-giac-3.js |
| lossKind | 8447 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8462 | 1 | — | 0120-giac-3.js |
| lossFound | 8466 | 18 | — | 0120-giac-3.js |
| settleLoss | 8486 | 35 | — | 0120-giac-3.js |
| lossPreview | 8523 | 6 | — | 0120-giac-3.js |
| decParts | 8531 | 1 | — | 0120-giac-3.js |
| sigDigits | 8533 | 1 | — | 0120-giac-3.js |
| roundSig | 8535 | 1 | — | 0120-giac-3.js |
| decAgree | 8537 | 1 | — | 0120-giac-3.js |
| curPrecision | 8539 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8543 | 1 | — | 0120-giac-3.js |
| ansBack | 8559 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8577 | 1 | — | 0120-giac-3.js |
| bigGet | 8583 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8586 | 1 | — | 0120-giac-3.js |
| bigTried | 8587 | 1 | — | 0120-giac-3.js |
| hpGet | 8588 | 1 | — | 0120-giac-3.js |
| selUnc | 8592 | 5 | — | 0120-giac-3.js |
| lineUsable | 8598 | 1 | — | 0120-giac-3.js |
| refApprox | 8600 | 7 | — | 0120-giac-3.js |
| refineRefs | 8611 | 36 | — | 0120-giac-3.js |
| askExact | 8657 | 8 | — | 0120-giac-3.js |
| askValue | 8665 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8681 | 23 | — | 0120-giac-3.js |
| knowSure | 8706 | 26 | — | 0120-giac-3.js |
| sureRefs | 8733 | 6 | — | 0120-giac-3.js |
| lineAgain | 8744 | 1 | — | 0120-giac-3.js |
| ungrouped | 8745 | 1 | — | 0120-giac-3.js |
| bigExact | 8746 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8787 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8799 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8805 | 4 | — | 0120-giac-3.js |
| insertResult | 8810 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8849 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8858 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8860 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8866 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8867 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8875 | 1 | — | 0120-giac-3.js |
| renderHistory | 8883 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8922 | 4 | — | 0120-giac-3.js |
| drawOlder | 8926 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8941 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8945 | 12 | — | 0120-giac-3.js |
| historyItem | 8958 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9021 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9047 | 16 | — | 0120-giac-3.js |
| oneItems | 9070 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9071 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9072 | 11 | — | 0120-giac-3.js |
| oneLines | 9083 | 14 | — | 0120-giac-3.js |
| edgeFade | 9099 | 6 | — | 0120-giac-3.js |
| fadeSel | 9109 | 1 | — | 0120-giac-3.js |
| fadesIn | 9110 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9123 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9135 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9166 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9218 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9219 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9227 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9262 | 1 | — | 0120-giac-3.js |
| historyMenu | 9263 | 93 | — | 0120-giac-3.js |
| functionOfX | 9359 | 8 | — | 0120-giac-3.js |
| outerParens | 9368 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9387 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9446 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9456 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9466 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9479 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9484 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9496 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9498 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9511 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9514 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9534 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9540 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9541 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9548 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9578 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9579 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9583 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9601 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9719 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9767 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9958 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10020 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10055 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10076 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11190 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11204 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11213 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11214 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11231 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11235 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11236 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11248 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11258 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11320 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11360 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11493 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11535 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11542 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11543 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11555 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11556 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11557 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11558 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11564 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11590 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11604 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11611 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11627 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11696 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11738 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11747 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11756 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11765 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11775 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11791 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11799 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11805 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11821 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11826 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11838 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11839 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11841 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11844 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11850 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11863 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11864 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11866 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11873 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11894 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11905 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11910 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11931 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11941 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11951 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11958 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11966 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11967 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12016 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12020 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12030 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12079 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12097 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12098 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12099 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12100 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12103 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12108 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12115 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12118 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12131 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12133 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12144 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12152 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12180 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12182 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12196 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12212 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12246 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12260 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12267 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12268 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12280 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12285 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12447 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12457 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12475 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12484 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12505 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12511 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12532 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12538 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12548 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12563 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12595 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12600 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12639 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12669 | 4 | — | 0150-a-line-of-the.js |
| layers | 12673 | 17 | — | 0150-a-line-of-the.js |
| panel | 12692 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12737 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12812 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12820 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12837 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12888 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12918 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12945 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12950 | 14 | — | 0160-examples.js |
| runStarter | 12964 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12974 | 1 | — | 0160-examples.js |
| useExample | 13116 | 4 | — | 0160-examples.js |
| openExamples | 13120 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13156 | 8 | — | 0170-catalogs.js |
| readCatalog | 13171 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13237 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13245 | 7 | — | 0170-catalogs.js |
| catName | 13293 | 1 | — | 0170-catalogs.js |
| openCatalog | 13463 | 67 | — | 0170-catalogs.js |
| localName | 13535 | 8 | — | 0170-catalogs.js |
| catalogRow | 13543 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13583 | 6 | — | 0170-catalogs.js |
| argSep | 13591 | 1 | — | 0170-catalogs.js |
| syntaxText | 13592 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13603 | 4 | — | 0170-catalogs.js |
| useItem | 13607 | 5 | — | 0170-catalogs.js |
| unitText | 13650 | 5 | — | 0170-catalogs.js |
| loadSugData | 13655 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13662 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13690 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13706 | 15 | — | 0170-catalogs.js |
| unitsIn | 13723 | 14 | — | 0170-catalogs.js |
| unitNote | 13737 | 1 | — | 0170-catalogs.js |
| conversionChips | 13777 | 13 | — | 0170-catalogs.js |
| nameChips | 13792 | 40 | — | 0170-catalogs.js |
| unitCategory | 13833 | 4 | — | 0170-catalogs.js |
| showSuggest | 13837 | 11 | — | 0170-catalogs.js |
| applySuggest | 13849 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13876 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13918 | 62 | — | 0170-catalogs.js |
| argContext | 13986 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14004 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14041 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14073 | 1 | — | 0180-plot.js |
| topParts | 14075 | 12 | — | 0180-plot.js |
| topEquals | 14088 | 9 | — | 0180-plot.js |
| polarText | 14098 | 1 | — | 0180-plot.js |
| lineItems | 14100 | 28 | — | 0180-plot.js |
| equal2dKey | 14132 | 1 | — | 0180-plot.js |
| equal2dFor | 14133 | 9 | — | 0180-plot.js |
| plotItems | 14142 | 7 | — | 0180-plot.js |
| itemDefines | 14152 | 1 | — | 0180-plot.js |
| boxKind | 14167 | 1 | — | 0180-plot.js |
| tRange | 14169 | 1 | — | 0180-plot.js |
| sampleCurve | 14171 | 28 | — | 0180-plot.js |
| marchCells | 14201 | 48 | — | 0180-plot.js |
| gridAxis | 14249 | 1 | — | 0180-plot.js |
| computeImplicit | 14251 | 50 | — | 0180-plot.js |
| implicitWindow | 14302 | 8 | — | 0180-plot.js |
| shownExpr | 14313 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14325 | 1 | — | 0190-sliders.js |
| fkLetters | 14328 | 4 | — | 0190-sliders.js |
| sliderLetters | 14332 | 10 | — | 0190-sliders.js |
| withSliders | 14343 | 4 | — | 0190-sliders.js |
| sliderOf | 14350 | 9 | — | 0190-sliders.js |
| sliderSet | 14359 | 5 | — | 0190-sliders.js |
| sliderValues | 14364 | 5 | — | 0190-sliders.js |
| sliderShown | 14369 | 1 | — | 0190-sliders.js |
| sliderBox | 14372 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14500 | 22 | — | 0190-sliders.js |
| sliderGif | 14524 | 39 | — | 0190-sliders.js |
| frameWithBand | 14564 | 12 | — | 0190-sliders.js |
| closedCurve | 14578 | 6 | — | 0190-sliders.js |
| selfCrossings | 14590 | 35 | — | 0190-sliders.js |
| crossesItself | 14625 | 40 | — | 0190-sliders.js |
| polarCover | 14674 | 42 | — | 0190-sliders.js |
| overlapShare | 14716 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14756 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14787 | 1 | — | 0190-sliders.js |
| curveValue | 14788 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14809 | 23 | — | 0190-sliders.js |
| computeCurves | 14832 | 12 | — | 0190-sliders.js |
| curvesBox | 14845 | 8 | — | 0190-sliders.js |
| drawCurves | 14853 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14873 | 10 | — | 0190-sliders.js |
| openPlot | 14883 | 213 | — | 0190-sliders.js |
| openPlotWith | 15104 | 30 | — | 0190-sliders.js |
| askEngine | 15139 | 4 | — | 0190-sliders.js |
| askNumber | 15148 | 4 | — | 0190-sliders.js |
| askText | 15154 | 1 | — | 0190-sliders.js |
| withoutC | 15158 | 8 | — | 0190-sliders.js |
| applyPending | 15167 | 45 | — | 0190-sliders.js |
| compute | 15212 | 98 | — | 0190-sliders.js |
| autoView | 15310 | 50 | — | 0190-sliders.js |
| ctlRoom | 15361 | 4 | — | 0190-sliders.js |
| withoutRoom | 15366 | 5 | — | 0190-sliders.js |
| gifRoom | 15372 | 5 | — | 0190-sliders.js |
| niceStep | 15377 | 6 | — | 0190-sliders.js |
| fmt | 15384 | 7 | — | 0190-sliders.js |
| gridValues | 15393 | 8 | — | 0190-sliders.js |
| viewOk | 15402 | 4 | — | 0190-sliders.js |
| draw | 15406 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15517 | 27 | — | 0190-sliders.js |
| shortValue | 15546 | 10 | — | 0190-sliders.js |
| zoom | 15556 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15587 | 134 | — | 0190-sliders.js |
| showPoint | 15721 | 22 | — | 0190-sliders.js |
| setItems | 15744 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15776 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15824 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15825 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15830 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15846 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15850 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15851 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15866 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15895 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15909 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15934 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16002 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16004 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16008 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16020 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16034 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16040 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16049 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16075 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16093 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16117 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16129 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16143 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16151 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16171 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16194 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16202 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16204 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16218 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16244 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16246 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16252 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16274 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16276 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16296 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16319 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16325 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16332 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16354 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16385 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16391 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16401 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16433 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16453 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16455 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16465 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16483 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16491 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16498 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16515 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16527 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16540 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16542 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16547 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16553 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16554 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16556 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16557 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16564 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16574 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16582 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16634 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16655 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16660 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16668 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16683 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16715 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16784 | 65 | — | 0230-area.js |
| syncAreaBox | 16850 | 8 | — | 0230-area.js |
| setAreaOpen | 16860 | 11 | — | 0230-area.js |
| revToggled | 16873 | 11 | — | 0230-area.js |
| revFailed | 16892 | 6 | — | 0230-area.js |
| revLit | 16898 | 1 | — | 0230-area.js |
| revTo3d | 16899 | 25 | — | 0230-area.js |
| revHint | 16926 | 13 | — | 0230-area.js |
| revReady | 16941 | 7 | — | 0230-area.js |
| buildShapes | 16952 | 27 | — | 0230-area.js |
| buildShapes2d | 16979 | 1 | — | 0230-area.js |
| drawShape2d | 16982 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16994 | 23 | — | 0230-area.js |
| areaG | 17017 | 1 | — | 0230-area.js |
| areaTyped | 17021 | 1 | — | 0230-area.js |
| areaPairChanged | 17022 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17094 | 16 | — | 0230-area.js |
| findCrossings | 17114 | 44 | — | 0230-area.js |
| crossingsOver | 17161 | 12 | — | 0230-area.js |
| short | 17174 | 1 | — | 0230-area.js |
| splitRoots | 17176 | 8 | — | 0230-area.js |
| computeArea | 17187 | 12 | — | 0230-area.js |
| areaNotDrawn | 17200 | 10 | — | 0230-area.js |
| areaKey | 17211 | 4 | — | 0230-area.js |
| showAreaMode | 17215 | 7 | — | 0230-area.js |
| setAreaMode | 17222 | 11 | — | 0230-area.js |
| revealArea | 17234 | 9 | — | 0230-area.js |
| computeAreaOnly | 17244 | 95 | — | 0230-area.js |
| seriesY | 17341 | 11 | — | 0230-area.js |
| drawArea | 17352 | 88 | — | 0230-area.js |
| fmtK | 17441 | 5 | — | 0230-area.js |
| revState | 17447 | 4 | — | 0230-area.js |
| revUndoable | 17451 | 12 | — | 0230-area.js |
| revRestore | 17463 | 7 | — | 0230-area.js |
| revOpen | 17471 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17490 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17491 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17493 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17498 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17510 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17513 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17526 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17541 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17590 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17597 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17604 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17615 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17638 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17659 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17673 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17683 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17687 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17742 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17744 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17890 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17917 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18008 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18154 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18186 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18199 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18215 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18216 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18218 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18230 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18243 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18250 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18254 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18265 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18471 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18488 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18654 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18672 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18675 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18699 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18719 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18726 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18751 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18764 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18830 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18943 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18978 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18991 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19021 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19043 | 1 | — | 0260-volume.js |
| shapeTo3d | 19045 | 7 | — | 0260-volume.js |
| buildVolume3d | 19052 | 146 | — | 0260-volume.js |
| volumeAuto | 19200 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19212 | 7 | — | 0260-volume.js |
| drawSphere | 19221 | 26 | — | 0260-volume.js |
| clearVolume | 19248 | 8 | — | 0260-volume.js |
| setVolumeShade | 19258 | 15 | — | 0260-volume.js |
| solidNow | 19281 | 7 | — | 0260-volume.js |
| showSolidValues | 19288 | 17 | — | 0260-volume.js |
| solidRefresh | 19306 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19311 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19318 | 30 | — | 0260-volume.js |
| volumeSetup | 19349 | 10 | — | 0260-volume.js |
| realRegion | 19369 | 10 | — | 0260-volume.js |
| findRealRegion | 19379 | 58 | — | 0260-volume.js |
| signChanges | 19438 | 9 | — | 0260-volume.js |
| polar | 19447 | 1 | — | 0260-volume.js |
| regionExpr | 19450 | 6 | — | 0260-volume.js |
| regionNumeric | 19458 | 10 | — | 0260-volume.js |
| regionDigits | 19469 | 1 | — | 0260-volume.js |
| regionExact | 19475 | 1 | — | 0260-volume.js |
| regionIntegral | 19478 | 8 | — | 0260-volume.js |
| aboutValue | 19487 | 1 | — | 0260-volume.js |
| computeVolume | 19490 | 32 | — | 0260-volume.js |
| encOffer | 19525 | 9 | — | 0260-volume.js |
| computeSurface | 19536 | 71 | — | 0260-volume.js |
| encD | 19630 | 1 | — | 0260-volume.js |
| encGrid | 19632 | 5 | — | 0260-volume.js |
| encParts | 19638 | 22 | — | 0260-volume.js |
| encEdge | 19662 | 14 | — | 0260-volume.js |
| nearSimples | 19677 | 12 | — | 0260-volume.js |
| nearSimple | 19689 | 1 | — | 0260-volume.js |
| shiftSq | 19691 | 1 | — | 0260-volume.js |
| encValues | 19693 | 1 | — | 0260-volume.js |
| encRound | 19695 | 39 | — | 0260-volume.js |
| encRect | 19736 | 33 | — | 0260-volume.js |
| encSum | 19771 | 28 | — | 0260-volume.js |
| encNumeric | 19801 | 6 | — | 0260-volume.js |
| encText | 19808 | 12 | — | 0260-volume.js |
| encExpr | 19822 | 13 | — | 0260-volume.js |
| encIntegral | 19837 | 20 | — | 0260-volume.js |
| encRegion | 19860 | 34 | — | 0260-volume.js |
| computeEnclosed | 19895 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19985 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19986 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19999 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20011 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20032 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20034 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20134 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20207 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20224 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20224 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20226 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20234 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20249 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20257 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20263 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20298 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20308 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20320 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20404 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20410 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20419 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20498 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20500 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20509 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20534 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20565 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20631 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20651 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20664 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20676 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20740 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20741 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20741 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20742 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20743 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20744 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20745 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20782 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20796 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20797 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20803 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20827 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20836 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20871 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20878 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20881 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20888 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20906 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20913 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20941 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20947 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20948 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21138 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21151 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21201 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21209 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21225 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21259 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21277 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21278 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21285 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21291 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21303 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21308 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21323 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21342 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21363 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21413 | 10 | — | 0290-3d-plot-1.js |
| labText | 21424 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21427 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21428 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21439 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21454 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21459 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21478 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21493 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21522 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21524 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21526 | 1 | — | 0290-3d-plot-1.js |
| digits | 21528 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21538 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21542 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21549 | 29 | — | 0290-3d-plot-1.js |
| digText | 21579 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21588 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21590 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21592 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21596 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21608 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21688 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21697 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21713 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21720 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21893 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21920 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21949 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21970 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21982 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21995 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22008 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22066 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22069 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22098 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22176 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22207 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22248 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22293 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22300 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22306 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22315 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22320 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22326 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22327 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22328 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22332 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22333 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22334 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22342 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22394 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22418 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22475 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22505 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22538 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22562 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22569 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22628 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22635 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22846 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22865 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22908 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22911 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22912 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22914 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22918 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22924 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23039 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23088 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23108 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23243 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23256 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23313 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23434 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23599 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23642 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23843 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23864 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23866 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23877 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23896 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23927 | 1 | — | 0310-3d-plot-3.js |
| pp | 23929 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23932 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23939 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23949 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23956 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23994 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24034 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24042 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24049 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24079 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24081 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24088 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24105 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24119 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24194 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24309 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24379 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24408 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24461 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24486 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24545 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24557 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24809 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24813 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25600 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25613 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25634 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25665 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25885 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25886 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25888 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25900 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25903 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25904 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25910 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25921 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25922 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25935 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25968 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25982 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26002 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26025 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26049 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26069 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26086 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26091 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26097 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26111 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26112 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26129 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26155 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26169 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26193 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26206 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26233 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26777 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26783 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26787 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26788 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26789 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26795 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26814 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26872 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26876 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26882 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26890 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26903 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27108 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27165 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27168 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27171 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27172 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27173 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27199 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27206 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27218 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27227 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27247 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27270 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27276 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27280 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27299 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27337 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27381 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27415 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27417 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27418 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27424 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27426 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27438 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27451 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27463 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27474 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27493 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27506 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27528 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27535 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27547 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27552 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27597 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27625 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27640 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27688 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27936 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27961 | 14 | — | 0380-user-definitions.js |
| noteNames | 27976 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27995 | 8 | — | 0380-user-definitions.js |
| noArgument | 28004 | 1 | — | 0380-user-definitions.js |
| savedForm | 28006 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28011 | 30 | — | 0380-user-definitions.js |
| renameDef | 28045 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28056 | 5 | — | 0380-user-definitions.js |
| defsNow | 28094 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28100 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28116 | 1 | — | 0380-user-definitions.js |
| openDefs | 28117 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28272 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28280 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28299 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28327 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28337 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28338 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28347 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28358 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28368 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28412 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28433 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28445 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28458 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28471 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28472 | 28 | — | 0400-history-search-selection.js |
| selKey | 28505 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28506 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28530 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28555 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28563 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28592 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28599 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28613 | 15 | — | 0400-history-search-selection.js |
| selMore | 28628 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28701 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28706 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28718 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28719 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28735 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28744 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28774 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28788 | 7 | — | 0410-memory-keys.js |
| showMemory | 28795 | 12 | — | 0410-memory-keys.js |
| memOp | 28813 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28832 | 1 | — | 0410-memory-keys.js |
| memRecall | 28841 | 3 | — | 0410-memory-keys.js |
| memAdd | 28846 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28916 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28930 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28947 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28952 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28969 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28979 | 5 | — | 0420-what-is-new.js |
| CARDS | 28986 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28994 | 5 | — | 0420-what-is-new.js |
| closeNews | 29001 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29002 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29046 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29069 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29073 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29084 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29086 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29114 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29128 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29133 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29142 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29192 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29194 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29210 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29220 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29230 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29238 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29240 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29261 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29283 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29301 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29310 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29327 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29330 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29336 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29345 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29355 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29366 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29395 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29402 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29423 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29424 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29438 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29444 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29450 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29465 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29569 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29576 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29604 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29610 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29619 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29626 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29633 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29639 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29644 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29649 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29650 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29651 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29660 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29665 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29676 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29683 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29707 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29710 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29727 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29758 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29768 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29773 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29776 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29779 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29783 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29794 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29813 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30035 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30052 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30054 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30062 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30066 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30073 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30082 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30089 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30096 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30119 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30120 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30124 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30136 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30150 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30212 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30245 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30332 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30345 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30382 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30384 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30386 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30389 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30396 | 1 | — | 0440-everyday-calculations.js |
| grown | 30399 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30401 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30480 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30482 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30521 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30552 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30574 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30633 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30643 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30653 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30751 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30825 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30874 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30951 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30995 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31005 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31065 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31074 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31101 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31102 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31148 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31163 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31167 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31173 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31179 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31226 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31242 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31244 | 5 | — | 0460-statistics-1.js |
| statNum | 31250 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31265 | 5 | — | 0460-statistics-1.js |
| statVal | 31274 | 4 | — | 0460-statistics-1.js |
| statPlain | 31286 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31297 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31309 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31321 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31334 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31341 | 4 | — | 0460-statistics-1.js |
| statMedian | 31351 | 1 | — | 0460-statistics-1.js |
| statSum | 31355 | 5 | — | 0460-statistics-1.js |
| statOne | 31361 | 17 | — | 0460-statistics-1.js |
| allSame | 31381 | 1 | — | 0460-statistics-1.js |
| statLine | 31384 | 17 | — | 0460-statistics-1.js |
| statR2 | 31403 | 10 | — | 0460-statistics-1.js |
| statModels | 31414 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31531 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31545 | 1 | — | 0460-statistics-1.js |
| notePut | 31546 | 1 | — | 0460-statistics-1.js |
| noteSum | 31547 | 1 | — | 0460-statistics-1.js |
| cellPut | 31550 | 1 | — | 0460-statistics-1.js |
| cellSum | 31551 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31552 | 21 | — | 0460-statistics-1.js |
| slipKey | 31601 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31603 | 155 | — | 0460-statistics-1.js |
| importDecode | 31775 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31793 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31814 | 7 | — | 0460-statistics-1.js |
| importParse | 31822 | 33 | — | 0460-statistics-1.js |
| importFailText | 31855 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31869 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31884 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31960 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31984 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31990 | 2 | — | 0460-statistics-1.js |
| noteWord | 31994 | 1 | — | 0460-statistics-1.js |
| noteUses | 31996 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32010 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32700 | 9 | — | 0470-statistics-2.js |
| DISTS | 32710 | 7 | — | 0470-statistics-2.js |
| distCheck | 32719 | 7 | — | 0470-statistics-2.js |
| distPdf | 32727 | 14 | — | 0470-statistics-2.js |
| distMoments | 32762 | 7 | — | 0470-statistics-2.js |
| distRange | 32769 | 8 | — | 0470-statistics-2.js |
| distExpr | 32783 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32798 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32818 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32861 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32889 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32905 | 8 | — | 0470-statistics-2.js |
| tickNum | 32913 | 1 | — | 0470-statistics-2.js |
| binStep | 32917 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32928 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32930 | 1 | — | 0470-statistics-2.js |
| statsNow | 32936 | 1 | — | 0470-statistics-2.js |
| statsWith | 32943 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32955 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32978 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32992 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33746 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33752 | 5 | — | 0470-statistics-2.js |
| unitKind | 33770 | 1 | — | 0470-statistics-2.js |
| convUnits | 33773 | 1 | — | 0470-statistics-2.js |
| unitShort | 33775 | 1 | — | 0470-statistics-2.js |
| unitName | 33777 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33779 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33780 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33782 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33784 | 4 | — | 0470-statistics-2.js |
| plainText | 33794 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33796 | 6 | — | 0470-statistics-2.js |
| currencySign | 33803 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33810 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33816 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33818 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33821 | 1 | — | 0470-statistics-2.js |
| unitParts | 33823 | 13 | — | 0470-statistics-2.js |
| unitWords | 33837 | 1 | — | 0470-statistics-2.js |
| unitFind | 33839 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33861 | 33 | — | 0470-statistics-2.js |
| openConverter | 33896 | 5 | — | 0470-statistics-2.js |
| convertPane | 33908 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33915 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34377 | 6 | — | 0480-tools-1.js |
| toolTexts | 34388 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34401 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34410 | 4 | — | 0480-tools-1.js |
| toolMoment | 34419 | 1 | — | 0480-tools-1.js |
| toolCopy | 34420 | 1 | — | 0480-tools-1.js |
| toolKeep | 34421 | 1 | — | 0480-tools-1.js |
| toolMemo | 34423 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34424 | 1 | — | 0480-tools-1.js |
| itApi | 34425 | 8 | — | 0480-tools-1.js |
| loadCAD | 34434 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34440 | 4 | — | 0480-tools-1.js |
| cadApi | 34444 | 12 | — | 0480-tools-1.js |
| openCAD | 34456 | 4 | — | 0480-tools-1.js |
| pickCad | 34462 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34487 | 8 | — | 0480-tools-1.js |
| cadArrived | 34495 | 26 | — | 0480-tools-1.js |
| loadAR | 34522 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34525 | 4 | — | 0480-tools-1.js |
| arApi | 34531 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34538 | 3 | — | 0480-tools-1.js |
| loadTech | 34544 | 4 | — | 0480-tools-1.js |
| jsonOf | 34548 | 1 | — | 0480-tools-1.js |
| techApi | 34549 | 23 | — | 0480-tools-1.js |
| openTech | 34572 | 3 | — | 0480-tools-1.js |
| openToolLine | 34576 | 1 | — | 0480-tools-1.js |
| itKindOf | 34581 | 17 | — | 0480-tools-1.js |
| itWork | 34598 | 4 | — | 0480-tools-1.js |
| itPreview | 34603 | 8 | — | 0480-tools-1.js |
| itCommit | 34612 | 13 | — | 0480-tools-1.js |
| updateItBand | 34628 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34644 | 3 | — | 0480-tools-1.js |
| useTool | 34647 | 11 | — | 0480-tools-1.js |
| toolRow | 34658 | 5 | — | 0480-tools-1.js |
| openTools | 34663 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34730 | 2 | — | 0480-tools-1.js |
| PV | 34733 | 23 | — | 0480-tools-1.js |
| PHYS | 34758 | 146 | — | 0480-tools-1.js |
| typedSig | 34906 | 8 | — | 0480-tools-1.js |
| sigRound | 34918 | 17 | — | 0480-tools-1.js |
| unitShow | 34936 | 1 | — | 0480-tools-1.js |
| supNum | 34937 | 1 | — | 0480-tools-1.js |
| unitDim | 34940 | 8 | — | 0480-tools-1.js |
| closedExpr | 34951 | 1 | — | 0480-tools-1.js |
| physValue | 34952 | 16 | — | 0480-tools-1.js |
| physParse | 34969 | 6 | — | 0480-tools-1.js |
| physAsk | 34988 | 1 | — | 0480-tools-1.js |
| physGate | 34990 | 21 | — | 0480-tools-1.js |
| physSolve | 35011 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35063 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35260 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35261 | 1 | — | 0480-tools-1.js |
| prRng | 35264 | 5 | — | 0480-tools-1.js |
| prGcd | 35269 | 1 | — | 0480-tools-1.js |
| prQ | 35270 | 1 | — | 0480-tools-1.js |
| prQtext | 35271 | 1 | — | 0480-tools-1.js |
| prPoly | 35274 | 9 | — | 0480-tools-1.js |
| prMake | 35284 | 75 | — | 0480-tools-1.js |
| prSteps | 35360 | 1 | — | 0480-tools-1.js |
| prAsk | 35361 | 6 | — | 0480-tools-1.js |
| prAnswer | 35368 | 8 | — | 0480-tools-1.js |
| prParts | 35377 | 7 | — | 0480-tools-1.js |
| prJudge | 35385 | 23 | — | 0480-tools-1.js |
| prHint | 35409 | 11 | — | 0480-tools-1.js |
| prRedo | 35420 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35421 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35422 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35426 | 2 | — | 0480-tools-1.js |
| prIsIT | 35428 | 1 | — | 0480-tools-1.js |
| prSub | 35429 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35430 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35431 | 76 | — | 0480-tools-1.js |
| prAskIT | 35507 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35533 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35545 | 18 | — | 0480-tools-1.js |
| prHintIT | 35564 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35592 | 32 | — | 0480-tools-1.js |
| itGoName | 35740 | 6 | — | 0490-tools-2.js |
| itGo | 35746 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35751 | 23 | — | 0490-tools-2.js |
| openITIndex | 35774 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35788 | 13 | — | 0490-tools-2.js |
| prPrint | 35801 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35811 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35921 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36005 | 1 | — | 0490-tools-2.js |
| cardOf | 36014 | 1 | — | 0490-tools-2.js |
| levelName | 36015 | 1 | — | 0490-tools-2.js |
| openLearn | 36016 | 31 | — | 0490-tools-2.js |
| cardGraph | 36048 | 37 | — | 0490-tools-2.js |
| cardExample | 36089 | 18 | — | 0490-tools-2.js |
| cardSection | 36107 | 1 | — | 0490-tools-2.js |
| symLearned | 36124 | 1 | — | 0490-tools-2.js |
| symDictInto | 36125 | 25 | — | 0490-tools-2.js |
| symExample | 36154 | 7 | — | 0490-tools-2.js |
| symSlider | 36162 | 28 | — | 0490-tools-2.js |
| openSymCard | 36191 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36218 | 33 | — | 0490-tools-2.js |
| openCard | 36252 | 34 | — | 0490-tools-2.js |
| autoArgs | 36287 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36288 | 27 | — | 0490-tools-2.js |
| keyWhere | 36319 | 8 | — | 0490-tools-2.js |
| howShown | 36327 | 1 | — | 0490-tools-2.js |
| howGo | 36328 | 1 | — | 0490-tools-2.js |
| howRow | 36329 | 9 | — | 0490-tools-2.js |
| cardForLine | 36339 | 24 | — | 0490-tools-2.js |
| cardKeys | 36364 | 1 | — | 0490-tools-2.js |
| cardHow | 36369 | 7 | — | 0490-tools-2.js |
| lsE | 36377 | 1 | — | 0490-tools-2.js |
| lsS | 36378 | 1 | — | 0490-tools-2.js |
| ownText | 36380 | 1 | — | 0490-tools-2.js |
| lessonFill | 36391 | 10 | — | 0490-tools-2.js |
| prHow | 36403 | 1 | — | 0490-tools-2.js |
| unitSheet | 36406 | 10 | — | 0490-tools-2.js |
| newestLine | 36419 | 1 | — | 0490-tools-2.js |
| openToolId | 36420 | 1 | — | 0490-tools-2.js |
| open3dTry | 36421 | 7 | — | 0490-tools-2.js |
| needLine | 36428 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36429 | 36 | — | 0490-tools-2.js |
| openAppCard | 36465 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36484 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36489 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36497 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36509 | 8 | — | 0500-lists.js |
| openLists | 36517 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36541 | 2 | — | 0510-result-actions.js |
| copyActs | 36543 | 1 | — | 0510-result-actions.js |
| valueSheet | 36544 | 6 | — | 0510-result-actions.js |
| resultSheet | 36558 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36571 | 7 | — | 0510-result-actions.js |
| keepResult | 36586 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36596 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36772 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36980 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37022 | 1 | — | 0520-settings.js |
| updateChips | 37023 | 12 | — | 0520-settings.js |
| fitBar | 37043 | 6 | — | 0520-settings.js |
| fitEntry | 37068 | 27 | — | 0520-settings.js |
| fieldInSight | 37097 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37107 | 10 | — | 0520-settings.js |
| precisionOther | 37118 | 6 | — | 0520-settings.js |
| cycle | 37124 | 7 | — | 0520-settings.js |
| quickNow | 37135 | 1 | — | 0520-settings.js |
| quickSheet | 37136 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37158 | 6 | — | 0520-settings.js |
| saveSettings | 37169 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37187 | 5 | — | 0530-about.js |
| shareApp | 37193 | 6 | — | 0530-about.js |
| sendFeedback | 37201 | 9 | — | 0530-about.js |
| openAbout | 37210 | 53 | — | 0530-about.js |
| loadLicenses | 37264 | 10 | — | 0530-about.js |
| openLicenses | 37274 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37303 | 1 | — | 0540-pro.js |
| proPrompt | 37309 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37346 | 5 | — | 0540-pro.js |
| openTerms | 37354 | 1 | — | 0540-pro.js |
| cautionLine | 37360 | 4 | — | 0540-pro.js |
| joinSentences | 37365 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37370 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37382 | 1 | — | 0540-pro.js |
| PRO_LINE | 37384 | 24 | — | 0540-pro.js |
| PRO_INFO | 37409 | 32 | — | 0540-pro.js |
| proFeatures | 37445 | 7 | — | 0540-pro.js |
| proIco | 37475 | 6 | — | 0540-pro.js |
| freeFeatures | 37482 | 6 | — | 0540-pro.js |
| openPro | 37488 | 7 | — | 0540-pro.js |
| proStrip | 37499 | 18 | — | 0540-pro.js |
| fillPro | 37517 | 78 | — | 0540-pro.js |
| buyPro | 37595 | 4 | — | 0540-pro.js |
| restorePro | 37599 | 5 | — | 0540-pro.js |
| proChanged | 37605 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37621 | 30 | — | 0550-export.js |
| plainNumber | 37656 | 4 | — | 0550-export.js |
| clearHistImport | 37668 | 4 | histImport | 0550-export.js |
| importHistory | 37672 | 6 | histImport | 0550-export.js |
| csvContext | 37693 | 6 | — | 0550-export.js |
| readContext | 37699 | 13 | — | 0550-export.js |
| mapSnapshot | 37712 | 1 | — | 0550-export.js |
| fitFormOk | 37717 | 1 | — | 0550-export.js |
| histArith | 37718 | 1 | — | 0550-export.js |
| histValueOk | 37719 | 1 | — | 0550-export.js |
| saysExact | 37722 | 1 | — | 0550-export.js |
| keptValueOk | 37723 | 1 | — | 0550-export.js |
| histDec | 37731 | 1 | — | 0550-export.js |
| histKindCell | 37739 | 1 | — | 0550-export.js |
| histValueCell | 37747 | 1 | — | 0550-export.js |
| histSolFits | 37750 | 9 | — | 0550-export.js |
| histValueFits | 37762 | 21 | — | 0550-export.js |
| histToolFromFile | 37787 | 15 | — | 0550-export.js |
| exprForm | 37806 | 1 | — | 0550-export.js |
| histKeyExpr | 37807 | 1 | — | 0550-export.js |
| histFromComma | 37809 | 7 | — | 0550-export.js |
| histFromFile | 37820 | 6 | — | 0550-export.js |
| histExprFromFile | 37829 | 4 | — | 0550-export.js |
| histMinute | 37835 | 1 | — | 0550-export.js |
| histFileSame | 37848 | 23 | — | 0550-export.js |
| histAnswerKey | 37874 | 6 | — | 0550-export.js |
| histSameLine | 37883 | 2 | — | 0550-export.js |
| renumberRead | 37889 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37904 | 6 | — | 0550-export.js |
| parseHistoryFile | 37911 | 98 | — | 0550-export.js |
| histCsvKey | 38034 | 1 | — | 0550-export.js |
| readHistoryFile | 38043 | 85 | histPinned | 0550-export.js |
| historyFileText | 38132 | 1 | — | 0550-export.js |
| exportHistory | 38135 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38159 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38164 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38172 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38182 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38188 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38197 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38215 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38245 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38268 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38280 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38291 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38329 | 7 | — | 0570-back-pause.js |
| resetKeys | 38340 | 5 | — | 0570-back-pause.js |
| resetSheet | 38345 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38370 | 12 | — | 0570-back-pause.js |
| undoReady | 38384 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38388 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38390 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38393 | 7 | — | 0570-back-pause.js |
| resetAll | 38400 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38430 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38439 | 23 | — | 0570-back-pause.js |
| defsOf | 38462 | 1 | — | 0570-back-pause.js |
| namesGone | 38464 | 10 | — | 0570-back-pause.js |
| putBackLater | 38477 | 7 | — | 0570-back-pause.js |
| lostSheet | 38486 | 10 | — | 0570-back-pause.js |
| resetUndo | 38496 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38557 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38566 | 4 | — | 0570-back-pause.js |
| plainObj | 38570 | 1 | — | 0570-back-pause.js |
| keptInner | 38572 | 1 | — | 0570-back-pause.js |
| nameOk | 38574 | 1 | — | 0570-back-pause.js |
| textOk | 38575 | 1 | — | 0570-back-pause.js |
| defVarOk | 38576 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38577 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38580 | 2 | — | 0570-back-pause.js |
| backupValue | 38583 | 57 | — | 0570-back-pause.js |
| backupCheck | 38643 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38692 | 4 | — | 0570-back-pause.js |
| utf8Size | 38717 | 10 | — | 0570-back-pause.js |
| megabytes | 38727 | 1 | — | 0570-back-pause.js |
| groupedInt | 38728 | 1 | — | 0570-back-pause.js |
| backupOver | 38730 | 35 | — | 0570-back-pause.js |
| backupData | 38766 | 24 | — | 0570-back-pause.js |
| backupExport | 38790 | 31 | — | 0570-back-pause.js |
| backupSaved | 38822 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38836 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38854 | 13 | — | 0570-back-pause.js |
| backupArrived | 38868 | 7 | — | 0570-back-pause.js |
| backupSheet | 38876 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38906 | 1 | — | 0570-back-pause.js |
| defineEach | 38908 | 13 | — | 0570-back-pause.js |
| backupApply | 38921 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38972 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38973 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39006 | 3 | — | 0580-boot.js |
| activeSkin | 39009 | 1 | — | 0580-boot.js |
| skinFace | 39011 | 6 | — | 0580-boot.js |
| openSettingAt | 39018 | 8 | — | 0580-boot.js |
| openThemes | 39027 | 5 | — | 0580-boot.js |
| closeSkinTip | 39037 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39038 | 21 | skinTip | 0580-boot.js |
| tellBars | 39062 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39072 | 7 | — | 0580-boot.js |
| addKeyHint | 39080 | 4 | — | 0580-boot.js |
| syncKeyHints | 39084 | 6 | — | 0580-boot.js |
| fitKeyHints | 39092 | 13 | — | 0580-boot.js |
| applyTheme | 39106 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39137 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39162 | 19 | — | 0580-boot.js |
| chooseLanguage | 39184 | 5 | — | 0580-boot.js |
| langAutoLabel | 39190 | 5 | — | 0580-boot.js |
| langAutoNote | 39195 | 1 | — | 0580-boot.js |
| setLanguage | 39196 | 25 | — | 0580-boot.js |
| laterScript | 39249 | 19 | — | 0580-boot.js |
| holdTaps | 39269 | 14 | — | 0580-boot.js |
| readKatex | 39284 | 13 | — | 0580-boot.js |
| afterStart | 39298 | 1 | — | 0580-boot.js |
| boot | 39299 | 33 | — | 0580-boot.js |
| startEngine | 39332 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39377 | 8 | — | 0580-boot.js |
