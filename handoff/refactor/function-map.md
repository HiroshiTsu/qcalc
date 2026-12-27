# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,388、ページの関数の一番上の関数 1,808、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24797 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32974 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31992 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26217 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5777 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33891 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24541 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27671 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29795 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14866 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36749 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18249 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26886 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23626 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9751 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20932 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35041 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22619 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21704 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18472 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12269 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23418 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31585 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28100 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19036 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34736 | 146 | tools | 0480-tools-1.js |
| revShells | 17728 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17992 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5073 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15570 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12439 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1894 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2889 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1715 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11493 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1901 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2394 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28281 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8866 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2856 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28394 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31864 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1898 | 57 | 2 | keepLine, releaseKept |
| histSel | 1875 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1903 | 8 | 2 | liveCell, liveCellOff |
| page | 2185 | 8 | 2 | setPage, settingsChanged |
| sugData | 13608 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1877 | 5 | 2 | memAdd, memOp |
| backupTip | 38948 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1875 | 4 | 2 | closeNews, showNews |
| fromBand | 1904 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5699 | 4 | 2 | commit, commitWork |
| stopping | 5699 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39013 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1875 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1903 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1974 | 2 | 2 | autoFold, foldKeys |
| refitT | 871 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 955 | 1 | 2 | openSettings, saveSettings |
| livePending | 1902 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3618 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5699 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12928 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13608 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37642 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38256 | 1 | 2 | fileSaved, saveText |
| S | 920 | 81 | 1 | openSettings |
| NF | 987 | 46 | 1 | applyNumFmt |
| commaMode | 987 | 30 | 1 | applyNumFmt |
| engineReady | 3618 | 12 | 1 | startEngine |
| ansNos | 1733 | 10 | 1 | setAnsNos |
| PRO | 1273 | 6 | 1 | proChanged |
| dualKeys | 2394 | 6 | 1 | applyDualKeys |
| keysFolded | 2438 | 6 | 1 | foldKeys |
| rpnKeys | 2349 | 5 | 1 | buildKeypad |
| histTouching | 1917 | 4 | 1 | histTouchEnd |
| digitsSeen | 29211 | 4 | 1 | digitsMark |
| histReveal | 1907 | 3 | 1 | revealHistLine |
| pinch | 2034 | 3 | 1 | bindPinch |
| engineName | 37154 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1902 | 2 | 1 | showPreview |
| progEl | 2566 | 2 | 1 | progBand |
| rpnEl | 2766 | 2 | 1 | rpnPaint |
| previewTimer | 3618 | 2 | 1 | exprChanged |
| busyTimer | 5699 | 2 | 1 | commitWork |
| flashTimer | 6070 | 2 | 1 | flashRecorded |
| iRad | 15981 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 849 | 1 | — | 0040-settings.js |
| clampText | 850 | 1 | — | 0040-settings.js |
| textFactor | 851 | 1 | — | 0040-settings.js |
| textScale | 852 | 1 | — | 0040-settings.js |
| histScale | 853 | 1 | — | 0040-settings.js |
| wrapMode | 861 | 1 | — | 0040-settings.js |
| wrapChars | 862 | 1 | — | 0040-settings.js |
| applyWrap | 863 | 5 | — | 0040-settings.js |
| applyTextSize | 872 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 888 | 5 | refitT | 0040-settings.js |
| setTextFactor | 895 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 969 | 4 | — | 0050-number-format.js |
| localeFormat | 976 | 11 | — | 0050-number-format.js |
| groupLike | 994 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1009 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1048 | 14 | — | 0050-number-format.js |
| isDigit | 1062 | 1 | — | 0050-number-format.js |
| ungroupDots | 1068 | 5 | — | 0050-number-format.js |
| unApart | 1076 | 1 | — | 0050-number-format.js |
| toInternal | 1077 | 12 | — | 0050-number-format.js |
| basedPoint | 1090 | 1 | — | 0050-number-format.js |
| toDisplay | 1095 | 1 | — | 0050-number-format.js |
| answerDisplay | 1097 | 1 | — | 0050-number-format.js |
| withSigns | 1098 | 7 | — | 0050-number-format.js |
| displayed | 1105 | 8 | — | 0050-number-format.js |
| mathSource | 1130 | 13 | — | 0050-number-format.js |
| commaMath | 1144 | 17 | — | 0050-number-format.js |
| decSign | 1162 | 1 | — | 0050-number-format.js |
| digitSpaces | 1174 | 27 | — | 0050-number-format.js |
| groupedRun | 1204 | 11 | — | 0050-number-format.js |
| barsProblem | 1218 | 5 | — | 0050-number-format.js |
| formatProblem | 1224 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1274 | 8 | — | 0060-pro.js |
| proOffered | 1282 | 1 | — | 0060-pro.js |
| hasPro | 1283 | 1 | — | 0060-pro.js |
| proGate | 1354 | 6 | — | 0060-pro.js |
| maxPrecision | 1360 | 1 | — | 0060-pro.js |
| try3dLeft | 1370 | 4 | — | 0060-pro.js |
| can3d | 1374 | 1 | — | 0060-pro.js |
| may3d | 1376 | 1 | — | 0060-pro.js |
| open3dOk | 1378 | 6 | — | 0060-pro.js |
| startTry3d | 1384 | 6 | — | 0060-pro.js |
| endTry3d | 1391 | 7 | — | 0060-pro.js |
| showTry3d | 1398 | 1 | — | 0060-pro.js |
| trycadLeft | 1403 | 1 | — | 0060-pro.js |
| trycadMark | 1407 | 1 | — | 0060-pro.js |
| trycadWasOn | 1408 | 1 | — | 0060-pro.js |
| cadOk | 1409 | 12 | — | 0060-pro.js |
| endTrycad | 1421 | 6 | — | 0060-pro.js |
| left3d | 1429 | 6 | — | 0060-pro.js |
| reviewApi | 1459 | 4 | — | 0060-pro.js |
| reviewRec | 1463 | 1 | — | 0060-pro.js |
| installTime | 1471 | 6 | — | 0060-pro.js |
| reviewWhy | 1478 | 22 | — | 0060-pro.js |
| reviewMoment | 1501 | 6 | — | 0060-pro.js |
| askReview | 1507 | 6 | — | 0060-pro.js |
| reviewNote | 1513 | 1 | — | 0060-pro.js |
| noteUse | 1519 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1524 | 9 | — | 0060-pro.js |
| reviewDone | 1534 | 7 | — | 0060-pro.js |
| decimalsOnly | 1548 | 1 | — | 0060-pro.js |
| withFraction | 1550 | 1 | — | 0060-pro.js |
| optsFor | 1551 | 4 | — | 0060-pro.js |
| addNotes | 1558 | 4 | — | 0060-pro.js |
| exactBeside | 1565 | 4 | — | 0060-pro.js |
| plainerForms | 1569 | 19 | — | 0060-pro.js |
| engineOpts | 1588 | 7 | — | 0060-pro.js |
| timeLimit | 1620 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1638 | 14 | — | 0070-history.js |
| histLineCheck | 1680 | 16 | — | 0070-history.js |
| validAnsNo | 1696 | 1 | — | 0070-history.js |
| histNoOf | 1714 | 1 | — | 0070-history.js |
| numberLines | 1717 | 6 | histNo | 0070-history.js |
| ansSkip | 1732 | 1 | — | 0070-history.js |
| setAnsNos | 1741 | 4 | ansNos | 0070-history.js |
| ansOf | 1747 | 13 | — | 0070-history.js |
| ansFollowHistory | 1762 | 9 | — | 0070-history.js |
| ansOfNow | 1772 | 7 | — | 0070-history.js |
| keepAsAns | 1781 | 15 | — | 0070-history.js |
| ansAgain | 1796 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1819 | 6 | — | 0070-history.js |
| ansNowAt | 1826 | 6 | — | 0070-history.js |
| toAsk | 1847 | 1 | — | 0070-history.js |
| askUses | 1848 | 16 | — | 0070-history.js |
| saveHistoryNow | 1865 | 1 | — | 0070-history.js |
| trimHistory | 1868 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1928 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1934 | 1 | — | 0080-elements-1.js |
| histUser | 1935 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1936 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1962 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1977 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1988 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2010 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2016 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2035 | 1 | — | 0080-elements-1.js |
| pinchApply | 2038 | 9 | — | 0080-elements-1.js |
| freezeLong | 2051 | 9 | — | 0080-elements-1.js |
| thawLong | 2060 | 1 | — | 0080-elements-1.js |
| bindPinch | 2061 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2171 | 1 | — | 0080-elements-1.js |
| makeKey | 2210 | 46 | — | 0080-elements-1.js |
| bindPress | 2259 | 25 | — | 0080-elements-1.js |
| openVarPop | 2287 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2299 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2305 | 1 | — | 0080-elements-1.js |
| symPage | 2309 | 23 | — | 0080-elements-1.js |
| symFields | 2333 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2350 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2396 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2419 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2420 | 12 | — | 0080-elements-1.js |
| foldKeys | 2439 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2455 | 35 | — | 0080-elements-1.js |
| setPage | 2490 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2503 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2516 | 9 | — | 0080-elements-1.js |
| progOn | 2536 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2537 | 4 | — | 0080-elements-1.js |
| progType | 2542 | 7 | — | 0080-elements-1.js |
| progInt | 2550 | 5 | — | 0080-elements-1.js |
| progParts | 2555 | 11 | — | 0080-elements-1.js |
| progBand | 2567 | 10 | progEl | 0080-elements-1.js |
| progSave | 2577 | 1 | — | 0080-elements-1.js |
| rpnClean | 2593 | 10 | — | 0080-elements-1.js |
| rpnItem | 2604 | 8 | — | 0080-elements-1.js |
| rpnLine | 2613 | 1 | — | 0080-elements-1.js |
| rpnFill | 2615 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2622 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2629 | 1 | — | 0080-elements-1.js |
| rpnSave | 2631 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2632 | 1 | — | 0080-elements-1.js |
| rpnKey | 2636 | 7 | — | 0080-elements-1.js |
| rpnArg | 2646 | 14 | — | 0080-elements-1.js |
| rpnWork | 2663 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2673 | 1 | — | 0080-elements-1.js |
| rpnTake | 2674 | 16 | — | 0080-elements-1.js |
| rpnOp | 2690 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2715 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2726 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2737 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2743 | 7 | — | 0080-elements-1.js |
| rpnShown | 2754 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2767 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2796 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2799 | 6 | — | 0080-elements-1.js |
| progRefresh | 2806 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2811 | 37 | — | 0080-elements-1.js |
| offerUndo | 2857 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2862 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2880 | 6 | — | 0080-elements-1.js |
| nfOpts | 2890 | 1 | — | 0080-elements-1.js |
| tgt | 2894 | 1 | — | 0080-elements-1.js |
| boxed | 2894 | 1 | — | 0080-elements-1.js |
| targetChanged | 2897 | 1 | — | 0080-elements-1.js |
| boxSelected | 2899 | 1 | — | 0080-elements-1.js |
| stepOver | 2901 | 1 | — | 0080-elements-1.js |
| insert | 2902 | 34 | — | 0080-elements-1.js |
| naturalKey | 2941 | 17 | — | 0080-elements-1.js |
| naturalMove | 2960 | 11 | — | 0080-elements-1.js |
| mlOn | 2979 | 1 | — | 0080-elements-1.js |
| mlSetup | 2990 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3021 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3023 | 1 | — | 0080-elements-1.js |
| mlFromField | 3027 | 22 | — | 0080-elements-1.js |
| mlPlain | 3049 | 5 | — | 0080-elements-1.js |
| mlChanged | 3056 | 9 | — | 0080-elements-1.js |
| mlText | 3065 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3066 | 2 | — | 0080-elements-1.js |
| mlWords | 3069 | 5 | — | 0080-elements-1.js |
| mlInsert | 3075 | 14 | — | 0080-elements-1.js |
| mlAction | 3090 | 8 | — | 0080-elements-1.js |
| action | 3098 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3188 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3307 | 14 | — | 0080-elements-1.js |
| autosize | 3321 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3343 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3350 | 15 | — | 0080-elements-1.js |
| revealX | 3365 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3388 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3423 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3424 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3460 | 1 | — | 0086-key-modes.js |
| kmParen | 3462 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3468 | 5 | — | 0086-key-modes.js |
| kmBuild | 3473 | 12 | — | 0086-key-modes.js |
| firstModes | 3486 | 5 | — | 0086-key-modes.js |
| kmTitle | 3491 | 1 | — | 0086-key-modes.js |
| kmChoose | 3492 | 5 | — | 0086-key-modes.js |
| kmSet | 3497 | 4 | — | 0086-key-modes.js |
| kmSync | 3502 | 23 | — | 0086-key-modes.js |
| kmLeave | 3526 | 1 | — | 0086-key-modes.js |
| focusExpr | 3527 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3541 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3560 | 9 | — | 0090-elements-2.js |
| givenExpr | 3576 | 32 | — | 0090-elements-2.js |
| normalizeField | 3608 | 7 | — | 0090-elements-2.js |
| noteField | 3625 | 9 | — | 0090-elements-2.js |
| stepField | 3634 | 13 | — | 0090-elements-2.js |
| syncTyping | 3649 | 1 | — | 0090-elements-2.js |
| exprChanged | 3650 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3671 | 1 | — | 0090-elements-2.js |
| asRead | 3672 | 1 | — | 0090-elements-2.js |
| treeProblem | 3674 | 23 | — | 0090-elements-2.js |
| isOpen | 3698 | 1 | — | 0090-elements-2.js |
| updateMathView | 3702 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3735 | 9 | — | 0090-elements-2.js |
| mathMarks | 3747 | 9 | — | 0090-elements-2.js |
| naturalSource | 3762 | 8 | — | 0090-elements-2.js |
| revealAt | 3770 | 10 | — | 0090-elements-2.js |
| revealIn | 3781 | 5 | — | 0090-elements-2.js |
| inputNotes | 3832 | 72 | — | 0090-elements-2.js |
| withNotes | 3906 | 10 | — | 0090-elements-2.js |
| previewFor | 3918 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3943 | 9 | — | 0090-elements-2.js |
| previewRefs | 3955 | 9 | — | 0090-elements-2.js |
| stopPreview | 3966 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3967 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4006 | 17 | — | 0090-elements-2.js |
| resultOf | 4025 | 1 | — | 0090-elements-2.js |
| shownText | 4026 | 6 | — | 0090-elements-2.js |
| displayResult | 4032 | 7 | — | 0090-elements-2.js |
| typedAgain | 4043 | 5 | — | 0090-elements-2.js |
| copyResultText | 4048 | 5 | — | 0090-elements-2.js |
| latexOf | 4056 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4090 | 20 | — | 0090-elements-2.js |
| ungroupText | 4112 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4118 | 4 | — | 0090-elements-2.js |
| resultText | 4122 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4133 | 40 | — | 0090-elements-2.js |
| supText | 4186 | 1 | — | 0090-elements-2.js |
| topApprox | 4188 | 13 | — | 0090-elements-2.js |
| answerWords | 4204 | 6 | — | 0090-elements-2.js |
| resultLines | 4211 | 7 | — | 0090-elements-2.js |
| hasUnits | 4219 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4227 | 7 | — | 0090-elements-2.js |
| numberNodes | 4237 | 41 | — | 0090-elements-2.js |
| plainInto | 4279 | 14 | — | 0090-elements-2.js |
| groupText | 4299 | 14 | — | 0090-elements-2.js |
| mathWords | 4317 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4381 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4412 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4449 | 7 | — | 0090-elements-2.js |
| showResult | 4456 | 20 | — | 0090-elements-2.js |
| showReply | 4476 | 1 | — | 0090-elements-2.js |
| fitLines | 4479 | 34 | — | 0090-elements-2.js |
| isMathWord | 4516 | 1 | — | 0090-elements-2.js |
| mathResult | 4519 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4730 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4731 | 6 | — | 0090-elements-2.js |
| argName | 4817 | 8 | — | 0090-elements-2.js |
| argNames | 4825 | 1 | — | 0090-elements-2.js |
| kindText | 4826 | 7 | — | 0090-elements-2.js |
| localMessage | 4835 | 16 | — | 0090-elements-2.js |
| sayable | 4859 | 1 | — | 0090-elements-2.js |
| POLE | 4860 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4861 | 1 | — | 0090-elements-2.js |
| typedCall | 4863 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4867 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4878 | 1 | — | 0100-giac-1.js |
| casKind | 4882 | 4 | — | 0100-giac-1.js |
| lateReply | 4886 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4888 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4901 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4902 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4912 | 7 | — | 0100-giac-1.js |
| casHint | 4920 | 13 | — | 0100-giac-1.js |
| casLoad | 4936 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4940 | 9 | — | 0100-giac-1.js |
| casFailText | 4951 | 1 | — | 0100-giac-1.js |
| casPlain | 4958 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4959 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4964 | 6 | — | 0100-giac-1.js |
| casChecks | 4973 | 1 | — | 0100-giac-1.js |
| casSame | 4974 | 1 | — | 0100-giac-1.js |
| casClose | 4974 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4975 | 1 | — | 0100-giac-1.js |
| casCheck | 4975 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4982 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5012 | 21 | — | 0100-giac-1.js |
| casAngled | 5038 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5044 | 16 | — | 0100-giac-1.js |
| casSigned | 5063 | 9 | — | 0100-giac-1.js |
| casTry | 5073 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5221 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5244 | 65 | — | 0100-giac-1.js |
| whyNone | 5310 | 6 | — | 0100-giac-1.js |
| topArgs | 5317 | 10 | — | 0100-giac-1.js |
| orderNote | 5329 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5332 | 1 | — | 0100-giac-1.js |
| engineForm | 5333 | 1 | — | 0100-giac-1.js |
| exactAgain | 5344 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5355 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5393 | 15 | — | 0100-giac-1.js |
| quantityName | 5408 | 1 | — | 0100-giac-1.js |
| dimText | 5410 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5422 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5432 | 11 | — | 0100-giac-1.js |
| targetOf | 5444 | 19 | — | 0100-giac-1.js |
| dimSum | 5464 | 1 | — | 0100-giac-1.js |
| powersOf | 5465 | 1 | — | 0100-giac-1.js |
| sourceOf | 5467 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5486 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5487 | 1 | — | 0100-giac-1.js |
| otherKind | 5488 | 1 | — | 0100-giac-1.js |
| nearKind | 5491 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5549 | 25 | — | 0100-giac-1.js |
| showPreview | 5582 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5594 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5595 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5596 | 39 | — | 0100-giac-1.js |
| inchHint | 5638 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5652 | 1 | — | 0100-giac-1.js |
| symbolNote | 5655 | 21 | — | 0100-giac-1.js |
| inNote | 5677 | 4 | — | 0100-giac-1.js |
| inchNote | 5681 | 10 | — | 0100-giac-1.js |
| cutMessage | 5692 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5714 | 1 | — | 0100-giac-1.js |
| fieldStep | 5715 | 1 | — | 0100-giac-1.js |
| later | 5716 | 1 | — | 0100-giac-1.js |
| waits | 5717 | 1 | — | 0100-giac-1.js |
| commit | 5738 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5757 | 5 | — | 0100-giac-1.js |
| unanswered | 5764 | 7 | — | 0100-giac-1.js |
| exactCame | 5774 | 3 | — | 0100-giac-1.js |
| commitWork | 5777 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6062 | 1 | — | 0100-giac-1.js |
| keptStale | 6063 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6067 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6071 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6081 | 12 | — | 0100-giac-1.js |
| keepLine | 6093 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6134 | 20 | — | 0100-giac-1.js |
| releaseKept | 6156 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6188 | 1 | — | 0100-giac-1.js |
| keptCut | 6195 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6246 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6271 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6304 | 16 | — | 0100-giac-1.js |
| definitionKept | 6322 | 23 | — | 0100-giac-1.js |
| definitionMade | 6345 | 11 | — | 0100-giac-1.js |
| setInput | 6356 | 12 | — | 0100-giac-1.js |
| hasAns | 6374 | 1 | — | 0110-giac-2.js |
| ansResolved | 6375 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6396 | 7 | — | 0110-giac-2.js |
| announce | 6428 | 7 | — | 0110-giac-2.js |
| formBoxes | 6461 | 1 | — | 0110-giac-2.js |
| cfRow | 6463 | 1 | — | 0110-giac-2.js |
| cfCol | 6464 | 1 | — | 0110-giac-2.js |
| cfOp | 6465 | 1 | — | 0110-giac-2.js |
| cfBig | 6466 | 1 | — | 0110-giac-2.js |
| cfT | 6467 | 1 | — | 0110-giac-2.js |
| cfLbl | 6468 | 1 | — | 0110-giac-2.js |
| textWidth | 6568 | 1 | — | 0110-giac-2.js |
| cfTeX | 6570 | 1 | — | 0110-giac-2.js |
| renderTeX | 6571 | 4 | — | 0110-giac-2.js |
| scanBox | 6579 | 11 | — | 0110-giac-2.js |
| boxText | 6591 | 5 | — | 0110-giac-2.js |
| asUnknown | 6599 | 5 | — | 0110-giac-2.js |
| formUnknown | 6607 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6609 | 9 | — | 0110-giac-2.js |
| formVar | 6619 | 5 | — | 0110-giac-2.js |
| formValue | 6624 | 10 | — | 0110-giac-2.js |
| eqNames | 6635 | 4 | — | 0110-giac-2.js |
| countEq | 6639 | 1 | — | 0110-giac-2.js |
| formProblems | 6641 | 36 | — | 0110-giac-2.js |
| formMissing | 6678 | 9 | — | 0110-giac-2.js |
| openForm | 6688 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6811 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6873 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6897 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6947 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6951 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6986 | 7 | — | 0110-giac-2.js |
| showCellPos | 6993 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6998 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7027 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7037 | 1 | — | 0110-giac-2.js |
| buildEquations | 7038 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7072 | 2 | — | 0110-giac-2.js |
| removeEquation | 7074 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7085 | 6 | — | 0110-giac-2.js |
| eqSide | 7092 | 5 | — | 0110-giac-2.js |
| solveExpr | 7097 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7111 | 4 | — | 0110-giac-2.js |
| closeForm | 7115 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7127 | 4 | — | 0110-giac-2.js |
| focusBox | 7134 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7143 | 11 | — | 0110-giac-2.js |
| formEnter | 7157 | 17 | — | 0110-giac-2.js |
| formChanged | 7174 | 68 | — | 0110-giac-2.js |
| revealResult | 7246 | 14 | — | 0110-giac-2.js |
| formInsert | 7261 | 17 | — | 0110-giac-2.js |
| formCalculate | 7278 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7311 | 8 | — | 0110-giac-2.js |
| formRestore | 7319 | 8 | — | 0110-giac-2.js |
| formRemember | 7328 | 19 | — | 0110-giac-2.js |
| keepDraft | 7350 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7355 | 5 | — | 0110-giac-2.js |
| formStep | 7361 | 14 | — | 0110-giac-2.js |
| formClear | 7375 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7386 | 23 | — | 0110-giac-2.js |
| matrixCells | 7410 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7420 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7433 | 8 | — | 0110-giac-2.js |
| tableIn | 7450 | 18 | — | 0110-giac-2.js |
| splitRow | 7468 | 1 | — | 0110-giac-2.js |
| pasteValue | 7484 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7492 | 10 | — | 0110-giac-2.js |
| pastedValues | 7503 | 7 | — | 0110-giac-2.js |
| pastedCells | 7511 | 8 | — | 0110-giac-2.js |
| pasteText | 7521 | 6 | — | 0110-giac-2.js |
| clipApi | 7530 | 1 | — | 0110-giac-2.js |
| clipShow | 7533 | 4 | — | 0110-giac-2.js |
| clipLook | 7537 | 8 | — | 0110-giac-2.js |
| clipPaste | 7545 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7558 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7627 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7636 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7665 | 27 | — | 0110-giac-2.js |
| parseBlock | 7693 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7707 | 21 | — | 0110-giac-2.js |
| formPaste | 7728 | 28 | — | 0110-giac-2.js |
| splitTop | 7758 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7769 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7812 | 9 | — | 0110-giac-2.js |
| hasX | 7827 | 1 | — | 0110-giac-2.js |
| r6 | 7828 | 1 | — | 0110-giac-2.js |
| eqVars | 7829 | 4 | — | 0110-giac-2.js |
| formGraphable | 7833 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7853 | 12 | — | 0110-giac-2.js |
| around | 7865 | 1 | — | 0110-giac-2.js |
| pairText | 7867 | 1 | — | 0110-giac-2.js |
| formGraph | 7868 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7952 | 11 | — | 0120-giac-3.js |
| plotSystem | 7964 | 15 | — | 0120-giac-3.js |
| matrixRows | 7990 | 15 | — | 0120-giac-3.js |
| graphRoute | 8005 | 39 | — | 0120-giac-3.js |
| graphOf | 8044 | 23 | — | 0120-giac-3.js |
| graphLabel | 8068 | 2 | — | 0120-giac-3.js |
| plottable | 8075 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8084 | 1 | — | 0120-giac-3.js |
| beforeClose | 8086 | 4 | — | 0120-giac-3.js |
| selectBox | 8092 | 17 | — | 0120-giac-3.js |
| firstPart | 8111 | 1 | — | 0120-giac-3.js |
| referenceParts | 8125 | 1 | — | 0120-giac-3.js |
| referenceText | 8126 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8127 | 1 | — | 0120-giac-3.js |
| lineRefs | 8129 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8130 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8157 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8179 | 1 | — | 0120-giac-3.js |
| asValue | 8182 | 1 | — | 0120-giac-3.js |
| refsPut | 8184 | 23 | — | 0120-giac-3.js |
| putAns | 8213 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8224 | 1 | — | 0120-giac-3.js |
| isOwnName | 8235 | 1 | — | 0120-giac-3.js |
| ansApart | 8236 | 1 | — | 0120-giac-3.js |
| ansFixed | 8237 | 12 | — | 0120-giac-3.js |
| ansNot | 8249 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8263 | 1 | — | 0120-giac-3.js |
| hasConstant | 8296 | 4 | — | 0120-giac-3.js |
| rowValue | 8301 | 9 | — | 0120-giac-3.js |
| insertText | 8314 | 1 | — | 0120-giac-3.js |
| wrapValue | 8315 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8318 | 7 | — | 0120-giac-3.js |
| roundHowText | 8326 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8332 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8338 | 1 | — | 0120-giac-3.js |
| sureZeros | 8343 | 5 | — | 0120-giac-3.js |
| farFrom | 8349 | 8 | — | 0120-giac-3.js |
| halfUlp | 8358 | 1 | — | 0120-giac-3.js |
| keptValue | 8366 | 11 | — | 0120-giac-3.js |
| applyUnc | 8379 | 1 | — | 0120-giac-3.js |
| settlePM | 8384 | 1 | — | 0120-giac-3.js |
| settleUnc | 8389 | 24 | — | 0120-giac-3.js |
| pmRight | 8430 | 1 | — | 0120-giac-3.js |
| lossKind | 8431 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8446 | 1 | — | 0120-giac-3.js |
| lossFound | 8450 | 18 | — | 0120-giac-3.js |
| settleLoss | 8470 | 35 | — | 0120-giac-3.js |
| lossPreview | 8507 | 6 | — | 0120-giac-3.js |
| decParts | 8515 | 1 | — | 0120-giac-3.js |
| sigDigits | 8517 | 1 | — | 0120-giac-3.js |
| roundSig | 8519 | 1 | — | 0120-giac-3.js |
| decAgree | 8521 | 1 | — | 0120-giac-3.js |
| curPrecision | 8523 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8527 | 1 | — | 0120-giac-3.js |
| ansBack | 8543 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8561 | 1 | — | 0120-giac-3.js |
| bigGet | 8567 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8570 | 1 | — | 0120-giac-3.js |
| bigTried | 8571 | 1 | — | 0120-giac-3.js |
| hpGet | 8572 | 1 | — | 0120-giac-3.js |
| selUnc | 8576 | 5 | — | 0120-giac-3.js |
| lineUsable | 8582 | 1 | — | 0120-giac-3.js |
| refApprox | 8584 | 7 | — | 0120-giac-3.js |
| refineRefs | 8595 | 36 | — | 0120-giac-3.js |
| askExact | 8641 | 8 | — | 0120-giac-3.js |
| askValue | 8649 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8665 | 23 | — | 0120-giac-3.js |
| knowSure | 8690 | 26 | — | 0120-giac-3.js |
| sureRefs | 8717 | 6 | — | 0120-giac-3.js |
| lineAgain | 8728 | 1 | — | 0120-giac-3.js |
| ungrouped | 8729 | 1 | — | 0120-giac-3.js |
| bigExact | 8730 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8771 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8783 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8789 | 4 | — | 0120-giac-3.js |
| insertResult | 8794 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8833 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8842 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8844 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8850 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8851 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8859 | 1 | — | 0120-giac-3.js |
| renderHistory | 8867 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8906 | 4 | — | 0120-giac-3.js |
| drawOlder | 8910 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8925 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8929 | 12 | — | 0120-giac-3.js |
| historyItem | 8942 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9005 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9031 | 16 | — | 0120-giac-3.js |
| oneItems | 9054 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9055 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9056 | 11 | — | 0120-giac-3.js |
| oneLines | 9067 | 14 | — | 0120-giac-3.js |
| edgeFade | 9083 | 6 | — | 0120-giac-3.js |
| fadeSel | 9093 | 1 | — | 0120-giac-3.js |
| fadesIn | 9094 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9107 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9119 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9150 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9202 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9203 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9211 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9246 | 1 | — | 0120-giac-3.js |
| historyMenu | 9247 | 93 | — | 0120-giac-3.js |
| functionOfX | 9343 | 8 | — | 0120-giac-3.js |
| outerParens | 9352 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9371 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9430 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9440 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9450 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9463 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9468 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9480 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9482 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9495 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9498 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9524 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9525 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9532 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9562 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9563 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9567 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9585 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9703 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9751 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9942 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10004 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10039 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10060 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11174 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11188 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11191 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11198 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11215 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11220 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11232 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11242 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11304 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11344 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11477 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11519 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11526 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11527 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11539 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11540 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11541 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11542 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11548 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11574 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11588 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11595 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11611 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11680 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11722 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11731 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11740 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11749 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11759 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11775 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11783 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11789 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11805 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11810 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11822 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11823 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11825 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11828 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11834 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11847 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11848 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11850 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11857 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11878 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11889 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11894 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11915 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11925 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11935 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11942 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11950 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11951 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12000 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12004 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12014 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12063 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12081 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12082 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12083 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12084 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12087 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12092 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12099 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12102 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12115 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12117 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12128 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12136 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12164 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12166 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12180 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12196 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12230 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12244 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12251 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12252 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12264 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12269 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12431 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12441 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12459 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12468 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12489 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12495 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12516 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12522 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12532 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12547 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12579 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12584 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12623 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12653 | 4 | — | 0150-a-line-of-the.js |
| layers | 12657 | 17 | — | 0150-a-line-of-the.js |
| panel | 12676 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12721 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12796 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12804 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12821 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12872 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12902 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12929 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12934 | 14 | — | 0160-examples.js |
| runStarter | 12948 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12958 | 1 | — | 0160-examples.js |
| useExample | 13100 | 4 | — | 0160-examples.js |
| openExamples | 13104 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13140 | 8 | — | 0170-catalogs.js |
| readCatalog | 13155 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13221 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13229 | 7 | — | 0170-catalogs.js |
| catName | 13277 | 1 | — | 0170-catalogs.js |
| openCatalog | 13447 | 68 | — | 0170-catalogs.js |
| localName | 13520 | 8 | — | 0170-catalogs.js |
| catalogRow | 13528 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13568 | 6 | — | 0170-catalogs.js |
| argSep | 13576 | 1 | — | 0170-catalogs.js |
| syntaxText | 13577 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13588 | 4 | — | 0170-catalogs.js |
| useItem | 13592 | 5 | — | 0170-catalogs.js |
| unitText | 13635 | 5 | — | 0170-catalogs.js |
| loadSugData | 13640 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13647 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13675 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13691 | 15 | — | 0170-catalogs.js |
| unitsIn | 13708 | 14 | — | 0170-catalogs.js |
| unitNote | 13722 | 1 | — | 0170-catalogs.js |
| conversionChips | 13760 | 13 | — | 0170-catalogs.js |
| nameChips | 13775 | 40 | — | 0170-catalogs.js |
| unitCategory | 13816 | 4 | — | 0170-catalogs.js |
| showSuggest | 13820 | 11 | — | 0170-catalogs.js |
| applySuggest | 13832 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13859 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13901 | 62 | — | 0170-catalogs.js |
| argContext | 13969 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13987 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14024 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14056 | 1 | — | 0180-plot.js |
| topParts | 14058 | 12 | — | 0180-plot.js |
| topEquals | 14071 | 9 | — | 0180-plot.js |
| polarText | 14081 | 1 | — | 0180-plot.js |
| lineItems | 14083 | 28 | — | 0180-plot.js |
| equal2dKey | 14115 | 1 | — | 0180-plot.js |
| equal2dFor | 14116 | 9 | — | 0180-plot.js |
| plotItems | 14125 | 7 | — | 0180-plot.js |
| itemDefines | 14135 | 1 | — | 0180-plot.js |
| boxKind | 14150 | 1 | — | 0180-plot.js |
| tRange | 14152 | 1 | — | 0180-plot.js |
| sampleCurve | 14154 | 28 | — | 0180-plot.js |
| marchCells | 14184 | 48 | — | 0180-plot.js |
| gridAxis | 14232 | 1 | — | 0180-plot.js |
| computeImplicit | 14234 | 50 | — | 0180-plot.js |
| implicitWindow | 14285 | 8 | — | 0180-plot.js |
| shownExpr | 14296 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14308 | 1 | — | 0190-sliders.js |
| fkLetters | 14311 | 4 | — | 0190-sliders.js |
| sliderLetters | 14315 | 10 | — | 0190-sliders.js |
| withSliders | 14326 | 4 | — | 0190-sliders.js |
| sliderOf | 14333 | 9 | — | 0190-sliders.js |
| sliderSet | 14342 | 5 | — | 0190-sliders.js |
| sliderValues | 14347 | 5 | — | 0190-sliders.js |
| sliderShown | 14352 | 1 | — | 0190-sliders.js |
| sliderBox | 14355 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14483 | 22 | — | 0190-sliders.js |
| sliderGif | 14507 | 39 | — | 0190-sliders.js |
| frameWithBand | 14547 | 12 | — | 0190-sliders.js |
| closedCurve | 14561 | 6 | — | 0190-sliders.js |
| selfCrossings | 14573 | 35 | — | 0190-sliders.js |
| crossesItself | 14608 | 40 | — | 0190-sliders.js |
| polarCover | 14657 | 42 | — | 0190-sliders.js |
| overlapShare | 14699 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14739 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14770 | 1 | — | 0190-sliders.js |
| curveValue | 14771 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14792 | 23 | — | 0190-sliders.js |
| computeCurves | 14815 | 12 | — | 0190-sliders.js |
| curvesBox | 14828 | 8 | — | 0190-sliders.js |
| drawCurves | 14836 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14856 | 10 | — | 0190-sliders.js |
| openPlot | 14866 | 213 | — | 0190-sliders.js |
| openPlotWith | 15087 | 30 | — | 0190-sliders.js |
| askEngine | 15122 | 4 | — | 0190-sliders.js |
| askNumber | 15131 | 4 | — | 0190-sliders.js |
| askText | 15137 | 1 | — | 0190-sliders.js |
| withoutC | 15141 | 8 | — | 0190-sliders.js |
| applyPending | 15150 | 45 | — | 0190-sliders.js |
| compute | 15195 | 98 | — | 0190-sliders.js |
| autoView | 15293 | 50 | — | 0190-sliders.js |
| ctlRoom | 15344 | 4 | — | 0190-sliders.js |
| withoutRoom | 15349 | 5 | — | 0190-sliders.js |
| gifRoom | 15355 | 5 | — | 0190-sliders.js |
| niceStep | 15360 | 6 | — | 0190-sliders.js |
| fmt | 15367 | 7 | — | 0190-sliders.js |
| gridValues | 15376 | 8 | — | 0190-sliders.js |
| viewOk | 15385 | 4 | — | 0190-sliders.js |
| draw | 15389 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15500 | 27 | — | 0190-sliders.js |
| shortValue | 15529 | 10 | — | 0190-sliders.js |
| zoom | 15539 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15570 | 134 | — | 0190-sliders.js |
| showPoint | 15704 | 22 | — | 0190-sliders.js |
| setItems | 15727 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15759 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15807 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15808 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15813 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15829 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15833 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15834 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15849 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15878 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15892 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15917 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15979 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15984 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15985 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15991 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16003 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16017 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16023 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16032 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16058 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16076 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16100 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16112 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16121 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16134 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16154 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16177 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16187 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16201 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16229 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16235 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16260 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16280 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16303 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16309 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16316 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16338 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16369 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16375 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16385 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16417 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16437 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16439 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16449 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16467 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16475 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16482 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16499 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16511 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16524 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16526 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16531 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16537 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16538 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16540 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16541 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16548 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16558 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16566 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16618 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16639 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16644 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16652 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16667 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16699 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16768 | 65 | — | 0230-area.js |
| syncAreaBox | 16834 | 8 | — | 0230-area.js |
| setAreaOpen | 16844 | 11 | — | 0230-area.js |
| revToggled | 16857 | 11 | — | 0230-area.js |
| revFailed | 16876 | 6 | — | 0230-area.js |
| revLit | 16882 | 1 | — | 0230-area.js |
| revTo3d | 16883 | 25 | — | 0230-area.js |
| revHint | 16910 | 13 | — | 0230-area.js |
| revReady | 16925 | 7 | — | 0230-area.js |
| buildShapes | 16936 | 27 | — | 0230-area.js |
| buildShapes2d | 16963 | 1 | — | 0230-area.js |
| drawShape2d | 16966 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16978 | 23 | — | 0230-area.js |
| areaG | 17001 | 1 | — | 0230-area.js |
| areaTyped | 17005 | 1 | — | 0230-area.js |
| areaPairChanged | 17006 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17078 | 16 | — | 0230-area.js |
| findCrossings | 17098 | 44 | — | 0230-area.js |
| crossingsOver | 17145 | 12 | — | 0230-area.js |
| short | 17158 | 1 | — | 0230-area.js |
| splitRoots | 17160 | 8 | — | 0230-area.js |
| computeArea | 17171 | 12 | — | 0230-area.js |
| areaNotDrawn | 17184 | 10 | — | 0230-area.js |
| areaKey | 17195 | 4 | — | 0230-area.js |
| showAreaMode | 17199 | 7 | — | 0230-area.js |
| setAreaMode | 17206 | 11 | — | 0230-area.js |
| revealArea | 17218 | 9 | — | 0230-area.js |
| computeAreaOnly | 17228 | 95 | — | 0230-area.js |
| seriesY | 17325 | 11 | — | 0230-area.js |
| drawArea | 17336 | 88 | — | 0230-area.js |
| fmtK | 17425 | 5 | — | 0230-area.js |
| revState | 17431 | 4 | — | 0230-area.js |
| revUndoable | 17435 | 12 | — | 0230-area.js |
| revRestore | 17447 | 7 | — | 0230-area.js |
| revOpen | 17455 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17474 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17475 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17477 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17482 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17494 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17497 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17510 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17525 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17574 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17581 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17588 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17599 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17622 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17643 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17657 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17667 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17671 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17726 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17728 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17874 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17901 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17992 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18138 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18170 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18183 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18199 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18200 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18202 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18214 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18227 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18234 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18238 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18249 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18455 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18472 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18638 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18656 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18659 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18683 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18703 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18710 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18735 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18748 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18814 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18927 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18962 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18975 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19005 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19027 | 1 | — | 0260-volume.js |
| shapeTo3d | 19029 | 7 | — | 0260-volume.js |
| buildVolume3d | 19036 | 146 | — | 0260-volume.js |
| volumeAuto | 19184 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19196 | 7 | — | 0260-volume.js |
| drawSphere | 19205 | 26 | — | 0260-volume.js |
| clearVolume | 19232 | 8 | — | 0260-volume.js |
| setVolumeShade | 19242 | 15 | — | 0260-volume.js |
| solidNow | 19265 | 7 | — | 0260-volume.js |
| showSolidValues | 19272 | 17 | — | 0260-volume.js |
| solidRefresh | 19290 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19295 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19302 | 30 | — | 0260-volume.js |
| volumeSetup | 19333 | 10 | — | 0260-volume.js |
| realRegion | 19353 | 10 | — | 0260-volume.js |
| findRealRegion | 19363 | 58 | — | 0260-volume.js |
| signChanges | 19422 | 9 | — | 0260-volume.js |
| polar | 19431 | 1 | — | 0260-volume.js |
| regionExpr | 19434 | 6 | — | 0260-volume.js |
| regionNumeric | 19442 | 10 | — | 0260-volume.js |
| regionDigits | 19453 | 1 | — | 0260-volume.js |
| regionExact | 19459 | 1 | — | 0260-volume.js |
| regionIntegral | 19462 | 8 | — | 0260-volume.js |
| aboutValue | 19471 | 1 | — | 0260-volume.js |
| computeVolume | 19474 | 32 | — | 0260-volume.js |
| encOffer | 19509 | 9 | — | 0260-volume.js |
| computeSurface | 19520 | 71 | — | 0260-volume.js |
| encD | 19614 | 1 | — | 0260-volume.js |
| encGrid | 19616 | 5 | — | 0260-volume.js |
| encParts | 19622 | 22 | — | 0260-volume.js |
| encEdge | 19646 | 14 | — | 0260-volume.js |
| nearSimples | 19661 | 12 | — | 0260-volume.js |
| nearSimple | 19673 | 1 | — | 0260-volume.js |
| shiftSq | 19675 | 1 | — | 0260-volume.js |
| encValues | 19677 | 1 | — | 0260-volume.js |
| encRound | 19679 | 39 | — | 0260-volume.js |
| encRect | 19720 | 33 | — | 0260-volume.js |
| encSum | 19755 | 28 | — | 0260-volume.js |
| encNumeric | 19785 | 6 | — | 0260-volume.js |
| encText | 19792 | 12 | — | 0260-volume.js |
| encExpr | 19806 | 13 | — | 0260-volume.js |
| encIntegral | 19821 | 20 | — | 0260-volume.js |
| encRegion | 19844 | 34 | — | 0260-volume.js |
| computeEnclosed | 19879 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19969 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19970 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19983 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19995 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20016 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20018 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20118 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20191 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20208 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20208 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20210 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20218 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20233 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20241 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20247 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20282 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20292 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20304 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20388 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20394 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20403 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20482 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20484 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20493 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20518 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20549 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20615 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20635 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20648 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20660 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20724 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20726 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20727 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20729 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20766 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20780 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20781 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20787 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20811 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20820 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20855 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20862 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20865 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20872 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20890 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20897 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20925 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20931 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20932 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21122 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21135 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21185 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21193 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21209 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21243 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21261 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21262 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21269 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21275 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21287 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21292 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21307 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21326 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21347 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21397 | 10 | — | 0290-3d-plot-1.js |
| labText | 21408 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21411 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21412 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21423 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21438 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21443 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21462 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21477 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21506 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21508 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21510 | 1 | — | 0290-3d-plot-1.js |
| digits | 21512 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21522 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21526 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21533 | 29 | — | 0290-3d-plot-1.js |
| digText | 21563 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21572 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21574 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21576 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21580 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21592 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21672 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21681 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21697 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21704 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21877 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21904 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21933 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21954 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21966 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21979 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21992 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22050 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22053 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22082 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22160 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22191 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22232 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22277 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22284 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22290 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22299 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22304 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22310 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22311 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22312 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22316 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22317 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22318 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22326 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22378 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22402 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22459 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22489 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22522 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22546 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22553 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22612 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22619 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22830 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22849 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22892 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22895 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22896 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22898 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22902 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22908 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23023 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23072 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23092 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23227 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23240 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23297 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23418 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23583 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23626 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23827 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23848 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23850 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23861 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23880 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23911 | 1 | — | 0310-3d-plot-3.js |
| pp | 23913 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23916 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23923 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23933 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23940 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23978 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24018 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24026 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24033 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24063 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24065 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24072 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24089 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24103 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24178 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24293 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24363 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24392 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24445 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24470 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24529 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24541 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24793 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24797 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25584 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25597 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25618 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25649 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25872 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25881 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25884 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25888 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25894 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25905 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25906 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25919 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25952 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25966 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25986 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26009 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26033 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26053 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26070 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26075 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26081 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26096 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26113 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26139 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26153 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26177 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26190 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26217 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26760 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26766 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26770 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26771 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26772 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26778 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26797 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26855 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26859 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26865 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26873 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26886 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27091 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27148 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27151 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27154 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27155 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27156 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27182 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27189 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27201 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27210 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27230 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27253 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27259 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27263 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27282 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27320 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27364 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27398 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27400 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27401 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27407 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27409 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27421 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27434 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27446 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27457 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27476 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27489 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27511 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27518 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27530 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27535 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27580 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27608 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27623 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27671 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27919 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27944 | 14 | — | 0380-user-definitions.js |
| noteNames | 27959 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27978 | 8 | — | 0380-user-definitions.js |
| noArgument | 27987 | 1 | — | 0380-user-definitions.js |
| savedForm | 27989 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27994 | 30 | — | 0380-user-definitions.js |
| renameDef | 28028 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28039 | 5 | — | 0380-user-definitions.js |
| defsNow | 28077 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28083 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28099 | 1 | — | 0380-user-definitions.js |
| openDefs | 28100 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28255 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28263 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28282 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28310 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28320 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28321 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28330 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28341 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28351 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28395 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28416 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28428 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28441 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28454 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28455 | 28 | — | 0400-history-search-selection.js |
| selKey | 28488 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28489 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28513 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28538 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28546 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28575 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28582 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28596 | 15 | — | 0400-history-search-selection.js |
| selMore | 28611 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28684 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28689 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28701 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28702 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28718 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28727 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28757 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28771 | 7 | — | 0410-memory-keys.js |
| showMemory | 28778 | 11 | — | 0410-memory-keys.js |
| memOp | 28795 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28814 | 1 | — | 0410-memory-keys.js |
| memRecall | 28823 | 3 | — | 0410-memory-keys.js |
| memAdd | 28828 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28898 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28912 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28929 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28934 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28951 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28961 | 5 | — | 0420-what-is-new.js |
| CARDS | 28968 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28976 | 5 | — | 0420-what-is-new.js |
| closeNews | 28983 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28984 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29028 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29051 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29052 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29055 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29066 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29068 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29096 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29102 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29110 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29115 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29124 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29174 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29176 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29192 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29202 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29212 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29220 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29222 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29243 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29265 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29283 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29292 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29309 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29312 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29318 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29327 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29337 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29348 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29373 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29377 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29384 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29405 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29406 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29420 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29426 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29432 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29447 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29551 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29558 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29586 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29592 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29601 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29608 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29615 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29621 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29626 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29631 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29632 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29633 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29642 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29647 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29658 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29665 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29689 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29692 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29709 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29740 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29750 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29755 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29758 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29761 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29765 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29776 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29795 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30017 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30034 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30036 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30044 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30048 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30055 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30064 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30071 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30078 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30101 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30102 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30106 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30118 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30132 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30194 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30227 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30314 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30327 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30364 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30366 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30368 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30371 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30378 | 1 | — | 0440-everyday-calculations.js |
| grown | 30381 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30383 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30462 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30464 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30503 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30513 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30529 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30534 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30556 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30615 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30625 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30635 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30733 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30807 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30856 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30933 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30977 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30987 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31047 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31054 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31056 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31083 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31084 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31130 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31145 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31149 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31155 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31161 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31208 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31224 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31226 | 5 | — | 0460-statistics-1.js |
| statNum | 31232 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31247 | 5 | — | 0460-statistics-1.js |
| statVal | 31256 | 4 | — | 0460-statistics-1.js |
| statPlain | 31268 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31279 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31291 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31303 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31316 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31323 | 4 | — | 0460-statistics-1.js |
| statMedian | 31333 | 1 | — | 0460-statistics-1.js |
| statSum | 31337 | 5 | — | 0460-statistics-1.js |
| statOne | 31343 | 17 | — | 0460-statistics-1.js |
| allSame | 31363 | 1 | — | 0460-statistics-1.js |
| statLine | 31366 | 17 | — | 0460-statistics-1.js |
| statR2 | 31385 | 10 | — | 0460-statistics-1.js |
| statModels | 31396 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31513 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31527 | 1 | — | 0460-statistics-1.js |
| notePut | 31528 | 1 | — | 0460-statistics-1.js |
| noteSum | 31529 | 1 | — | 0460-statistics-1.js |
| cellPut | 31532 | 1 | — | 0460-statistics-1.js |
| cellSum | 31533 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31534 | 21 | — | 0460-statistics-1.js |
| slipKey | 31583 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31585 | 155 | — | 0460-statistics-1.js |
| importDecode | 31757 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31775 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31796 | 7 | — | 0460-statistics-1.js |
| importParse | 31804 | 33 | — | 0460-statistics-1.js |
| importFailText | 31837 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31851 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31866 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31942 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31966 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31972 | 2 | — | 0460-statistics-1.js |
| noteWord | 31976 | 1 | — | 0460-statistics-1.js |
| noteUses | 31978 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31992 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32682 | 9 | — | 0470-statistics-2.js |
| DISTS | 32692 | 7 | — | 0470-statistics-2.js |
| distCheck | 32701 | 7 | — | 0470-statistics-2.js |
| distPdf | 32709 | 14 | — | 0470-statistics-2.js |
| distMoments | 32744 | 7 | — | 0470-statistics-2.js |
| distRange | 32751 | 8 | — | 0470-statistics-2.js |
| distExpr | 32765 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32780 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32800 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32843 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32871 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32887 | 8 | — | 0470-statistics-2.js |
| tickNum | 32895 | 1 | — | 0470-statistics-2.js |
| binStep | 32899 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32910 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32912 | 1 | — | 0470-statistics-2.js |
| statsNow | 32918 | 1 | — | 0470-statistics-2.js |
| statsWith | 32925 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32937 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32960 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32974 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33728 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33734 | 5 | — | 0470-statistics-2.js |
| unitKind | 33752 | 1 | — | 0470-statistics-2.js |
| convUnits | 33755 | 1 | — | 0470-statistics-2.js |
| unitShort | 33757 | 1 | — | 0470-statistics-2.js |
| unitName | 33759 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33761 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33762 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33764 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33766 | 4 | — | 0470-statistics-2.js |
| plainText | 33776 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33778 | 6 | — | 0470-statistics-2.js |
| currencySign | 33785 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33792 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33794 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33797 | 1 | — | 0470-statistics-2.js |
| unitParts | 33799 | 13 | — | 0470-statistics-2.js |
| unitWords | 33813 | 1 | — | 0470-statistics-2.js |
| unitFind | 33815 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33837 | 33 | — | 0470-statistics-2.js |
| openConverter | 33872 | 5 | — | 0470-statistics-2.js |
| convertPane | 33884 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33891 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34355 | 1 | — | 0480-tools-1.js |
| toolMatches | 34356 | 6 | — | 0480-tools-1.js |
| toolTexts | 34367 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34380 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34389 | 4 | — | 0480-tools-1.js |
| toolMoment | 34398 | 1 | — | 0480-tools-1.js |
| toolCopy | 34399 | 1 | — | 0480-tools-1.js |
| toolKeep | 34400 | 1 | — | 0480-tools-1.js |
| toolMemo | 34402 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34403 | 1 | — | 0480-tools-1.js |
| itApi | 34404 | 8 | — | 0480-tools-1.js |
| loadCAD | 34413 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34419 | 4 | — | 0480-tools-1.js |
| cadApi | 34423 | 12 | — | 0480-tools-1.js |
| openCAD | 34435 | 4 | — | 0480-tools-1.js |
| pickCad | 34441 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34466 | 8 | — | 0480-tools-1.js |
| cadArrived | 34474 | 26 | — | 0480-tools-1.js |
| loadAR | 34501 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34504 | 4 | — | 0480-tools-1.js |
| arApi | 34510 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34517 | 3 | — | 0480-tools-1.js |
| loadTech | 34523 | 4 | — | 0480-tools-1.js |
| jsonOf | 34527 | 1 | — | 0480-tools-1.js |
| techApi | 34528 | 23 | — | 0480-tools-1.js |
| openTech | 34551 | 3 | — | 0480-tools-1.js |
| openToolLine | 34555 | 1 | — | 0480-tools-1.js |
| itKindOf | 34560 | 17 | — | 0480-tools-1.js |
| itWork | 34577 | 4 | — | 0480-tools-1.js |
| itPreview | 34582 | 8 | — | 0480-tools-1.js |
| itCommit | 34591 | 13 | — | 0480-tools-1.js |
| updateItBand | 34607 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34623 | 3 | — | 0480-tools-1.js |
| useTool | 34626 | 11 | — | 0480-tools-1.js |
| toolRow | 34637 | 5 | — | 0480-tools-1.js |
| openTools | 34642 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34708 | 2 | — | 0480-tools-1.js |
| PV | 34711 | 23 | — | 0480-tools-1.js |
| PHYS | 34736 | 146 | — | 0480-tools-1.js |
| typedSig | 34884 | 8 | — | 0480-tools-1.js |
| sigRound | 34896 | 17 | — | 0480-tools-1.js |
| unitShow | 34914 | 1 | — | 0480-tools-1.js |
| supNum | 34915 | 1 | — | 0480-tools-1.js |
| unitDim | 34918 | 8 | — | 0480-tools-1.js |
| closedExpr | 34929 | 1 | — | 0480-tools-1.js |
| physValue | 34930 | 16 | — | 0480-tools-1.js |
| physParse | 34947 | 6 | — | 0480-tools-1.js |
| physAsk | 34966 | 1 | — | 0480-tools-1.js |
| physGate | 34968 | 21 | — | 0480-tools-1.js |
| physSolve | 34989 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35041 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35238 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35239 | 1 | — | 0480-tools-1.js |
| prRng | 35242 | 5 | — | 0480-tools-1.js |
| prGcd | 35247 | 1 | — | 0480-tools-1.js |
| prQ | 35248 | 1 | — | 0480-tools-1.js |
| prQtext | 35249 | 1 | — | 0480-tools-1.js |
| prPoly | 35252 | 9 | — | 0480-tools-1.js |
| prMake | 35262 | 75 | — | 0480-tools-1.js |
| prSteps | 35338 | 1 | — | 0480-tools-1.js |
| prAsk | 35339 | 6 | — | 0480-tools-1.js |
| prAnswer | 35346 | 8 | — | 0480-tools-1.js |
| prParts | 35355 | 7 | — | 0480-tools-1.js |
| prJudge | 35363 | 23 | — | 0480-tools-1.js |
| prHint | 35387 | 11 | — | 0480-tools-1.js |
| prRedo | 35398 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35399 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35400 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35404 | 2 | — | 0480-tools-1.js |
| prIsIT | 35406 | 1 | — | 0480-tools-1.js |
| prSub | 35407 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35408 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35409 | 76 | — | 0480-tools-1.js |
| prAskIT | 35485 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35511 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35523 | 18 | — | 0480-tools-1.js |
| prHintIT | 35542 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35570 | 32 | — | 0480-tools-1.js |
| itGoName | 35718 | 6 | — | 0490-tools-2.js |
| itGo | 35724 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35729 | 23 | — | 0490-tools-2.js |
| openITIndex | 35752 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35766 | 13 | — | 0490-tools-2.js |
| prPrint | 35779 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35789 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35899 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35983 | 1 | — | 0490-tools-2.js |
| cardOf | 35992 | 1 | — | 0490-tools-2.js |
| levelName | 35993 | 1 | — | 0490-tools-2.js |
| openLearn | 35994 | 30 | — | 0490-tools-2.js |
| cardGraph | 36025 | 37 | — | 0490-tools-2.js |
| cardExample | 36066 | 18 | — | 0490-tools-2.js |
| cardSection | 36084 | 1 | — | 0490-tools-2.js |
| symLearned | 36101 | 1 | — | 0490-tools-2.js |
| symDictInto | 36102 | 25 | — | 0490-tools-2.js |
| symExample | 36131 | 7 | — | 0490-tools-2.js |
| symSlider | 36139 | 28 | — | 0490-tools-2.js |
| openSymCard | 36168 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36195 | 33 | — | 0490-tools-2.js |
| openCard | 36229 | 34 | — | 0490-tools-2.js |
| autoArgs | 36264 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36265 | 27 | — | 0490-tools-2.js |
| keyWhere | 36296 | 8 | — | 0490-tools-2.js |
| howShown | 36304 | 1 | — | 0490-tools-2.js |
| howGo | 36305 | 1 | — | 0490-tools-2.js |
| howRow | 36306 | 9 | — | 0490-tools-2.js |
| cardForLine | 36316 | 24 | — | 0490-tools-2.js |
| cardKeys | 36341 | 1 | — | 0490-tools-2.js |
| cardHow | 36346 | 7 | — | 0490-tools-2.js |
| lsE | 36354 | 1 | — | 0490-tools-2.js |
| lsS | 36355 | 1 | — | 0490-tools-2.js |
| ownText | 36357 | 1 | — | 0490-tools-2.js |
| lessonFill | 36368 | 10 | — | 0490-tools-2.js |
| prHow | 36380 | 1 | — | 0490-tools-2.js |
| unitSheet | 36383 | 10 | — | 0490-tools-2.js |
| newestLine | 36396 | 1 | — | 0490-tools-2.js |
| openToolId | 36397 | 1 | — | 0490-tools-2.js |
| open3dTry | 36398 | 7 | — | 0490-tools-2.js |
| needLine | 36405 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36406 | 36 | — | 0490-tools-2.js |
| openAppCard | 36442 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36461 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36466 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36474 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36486 | 8 | — | 0500-lists.js |
| openLists | 36494 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36518 | 2 | — | 0510-result-actions.js |
| copyActs | 36520 | 1 | — | 0510-result-actions.js |
| valueSheet | 36521 | 6 | — | 0510-result-actions.js |
| resultSheet | 36535 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36548 | 7 | — | 0510-result-actions.js |
| keepResult | 36563 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36573 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36749 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36957 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36999 | 1 | — | 0520-settings.js |
| updateChips | 37000 | 12 | — | 0520-settings.js |
| fitBar | 37020 | 6 | — | 0520-settings.js |
| fitEntry | 37045 | 27 | — | 0520-settings.js |
| fieldInSight | 37074 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37084 | 10 | — | 0520-settings.js |
| precisionOther | 37095 | 6 | — | 0520-settings.js |
| cycle | 37101 | 7 | — | 0520-settings.js |
| quickNow | 37112 | 1 | — | 0520-settings.js |
| quickSheet | 37113 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37135 | 6 | — | 0520-settings.js |
| saveSettings | 37146 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37164 | 5 | — | 0530-about.js |
| shareApp | 37170 | 6 | — | 0530-about.js |
| sendFeedback | 37178 | 9 | — | 0530-about.js |
| openAbout | 37187 | 53 | — | 0530-about.js |
| loadLicenses | 37241 | 10 | — | 0530-about.js |
| openLicenses | 37251 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37280 | 1 | — | 0540-pro.js |
| proPrompt | 37286 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37323 | 5 | — | 0540-pro.js |
| openTerms | 37331 | 1 | — | 0540-pro.js |
| cautionLine | 37337 | 4 | — | 0540-pro.js |
| joinSentences | 37342 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37347 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37359 | 1 | — | 0540-pro.js |
| PRO_LINE | 37361 | 24 | — | 0540-pro.js |
| PRO_INFO | 37386 | 32 | — | 0540-pro.js |
| proFeatures | 37422 | 7 | — | 0540-pro.js |
| proIco | 37452 | 6 | — | 0540-pro.js |
| freeFeatures | 37459 | 6 | — | 0540-pro.js |
| openPro | 37465 | 7 | — | 0540-pro.js |
| proStrip | 37476 | 18 | — | 0540-pro.js |
| fillPro | 37494 | 78 | — | 0540-pro.js |
| buyPro | 37572 | 4 | — | 0540-pro.js |
| restorePro | 37576 | 5 | — | 0540-pro.js |
| proChanged | 37582 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37598 | 30 | — | 0550-export.js |
| plainNumber | 37633 | 4 | — | 0550-export.js |
| clearHistImport | 37645 | 4 | histImport | 0550-export.js |
| importHistory | 37649 | 6 | histImport | 0550-export.js |
| csvContext | 37670 | 6 | — | 0550-export.js |
| readContext | 37676 | 13 | — | 0550-export.js |
| mapSnapshot | 37689 | 1 | — | 0550-export.js |
| fitFormOk | 37694 | 1 | — | 0550-export.js |
| histArith | 37695 | 1 | — | 0550-export.js |
| histValueOk | 37696 | 1 | — | 0550-export.js |
| saysExact | 37699 | 1 | — | 0550-export.js |
| keptValueOk | 37700 | 1 | — | 0550-export.js |
| histDec | 37708 | 1 | — | 0550-export.js |
| histKindCell | 37716 | 1 | — | 0550-export.js |
| histValueCell | 37724 | 1 | — | 0550-export.js |
| histSolFits | 37727 | 9 | — | 0550-export.js |
| histValueFits | 37739 | 21 | — | 0550-export.js |
| histToolFromFile | 37764 | 15 | — | 0550-export.js |
| exprForm | 37783 | 1 | — | 0550-export.js |
| histKeyExpr | 37784 | 1 | — | 0550-export.js |
| histFromComma | 37786 | 7 | — | 0550-export.js |
| histFromFile | 37797 | 6 | — | 0550-export.js |
| histExprFromFile | 37806 | 4 | — | 0550-export.js |
| histMinute | 37812 | 1 | — | 0550-export.js |
| histFileSame | 37825 | 23 | — | 0550-export.js |
| histAnswerKey | 37851 | 6 | — | 0550-export.js |
| histSameLine | 37860 | 2 | — | 0550-export.js |
| renumberRead | 37866 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37881 | 6 | — | 0550-export.js |
| parseHistoryFile | 37888 | 98 | — | 0550-export.js |
| histCsvKey | 38011 | 1 | — | 0550-export.js |
| readHistoryFile | 38020 | 85 | histPinned | 0550-export.js |
| historyFileText | 38109 | 1 | — | 0550-export.js |
| exportHistory | 38112 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38136 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38141 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38149 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38159 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38165 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38174 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38192 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38222 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38245 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38257 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38268 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38306 | 7 | — | 0570-back-pause.js |
| resetKeys | 38317 | 5 | — | 0570-back-pause.js |
| resetSheet | 38322 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38347 | 12 | — | 0570-back-pause.js |
| undoReady | 38361 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38365 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38367 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38370 | 7 | — | 0570-back-pause.js |
| resetAll | 38377 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38407 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38416 | 23 | — | 0570-back-pause.js |
| defsOf | 38439 | 1 | — | 0570-back-pause.js |
| namesGone | 38441 | 10 | — | 0570-back-pause.js |
| putBackLater | 38454 | 7 | — | 0570-back-pause.js |
| lostSheet | 38463 | 10 | — | 0570-back-pause.js |
| resetUndo | 38473 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38534 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38543 | 4 | — | 0570-back-pause.js |
| plainObj | 38547 | 1 | — | 0570-back-pause.js |
| keptInner | 38549 | 1 | — | 0570-back-pause.js |
| nameOk | 38551 | 1 | — | 0570-back-pause.js |
| textOk | 38552 | 1 | — | 0570-back-pause.js |
| defVarOk | 38553 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38554 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38557 | 2 | — | 0570-back-pause.js |
| backupValue | 38560 | 57 | — | 0570-back-pause.js |
| backupCheck | 38620 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38669 | 4 | — | 0570-back-pause.js |
| utf8Size | 38694 | 10 | — | 0570-back-pause.js |
| megabytes | 38704 | 1 | — | 0570-back-pause.js |
| groupedInt | 38705 | 1 | — | 0570-back-pause.js |
| backupOver | 38707 | 35 | — | 0570-back-pause.js |
| backupData | 38743 | 24 | — | 0570-back-pause.js |
| backupExport | 38767 | 31 | — | 0570-back-pause.js |
| backupSaved | 38799 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38813 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38831 | 13 | — | 0570-back-pause.js |
| backupArrived | 38845 | 7 | — | 0570-back-pause.js |
| backupSheet | 38853 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38883 | 1 | — | 0570-back-pause.js |
| defineEach | 38885 | 13 | — | 0570-back-pause.js |
| backupApply | 38898 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38949 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38950 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38983 | 3 | — | 0580-boot.js |
| activeSkin | 38986 | 1 | — | 0580-boot.js |
| skinFace | 38988 | 6 | — | 0580-boot.js |
| openSettingAt | 38995 | 8 | — | 0580-boot.js |
| openThemes | 39004 | 5 | — | 0580-boot.js |
| closeSkinTip | 39014 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39015 | 21 | skinTip | 0580-boot.js |
| tellBars | 39039 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39049 | 7 | — | 0580-boot.js |
| addKeyHint | 39057 | 4 | — | 0580-boot.js |
| syncKeyHints | 39061 | 6 | — | 0580-boot.js |
| fitKeyHints | 39069 | 13 | — | 0580-boot.js |
| applyTheme | 39083 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39114 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39139 | 19 | — | 0580-boot.js |
| chooseLanguage | 39161 | 5 | — | 0580-boot.js |
| langAutoLabel | 39167 | 5 | — | 0580-boot.js |
| langAutoNote | 39172 | 1 | — | 0580-boot.js |
| setLanguage | 39173 | 25 | — | 0580-boot.js |
| laterScript | 39226 | 19 | — | 0580-boot.js |
| holdTaps | 39246 | 14 | — | 0580-boot.js |
| readKatex | 39261 | 13 | — | 0580-boot.js |
| afterStart | 39275 | 1 | — | 0580-boot.js |
| boot | 39276 | 33 | — | 0580-boot.js |
| startEngine | 39309 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39354 | 8 | — | 0580-boot.js |
