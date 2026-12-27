# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,143、ページの関数の一番上の関数 1,796、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24683 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32808 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31845 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26103 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5726 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33718 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24427 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27557 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29655 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14766 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36571 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18129 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26772 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23512 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9695 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20818 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34863 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22505 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21590 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18352 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12204 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23304 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31441 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27986 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18916 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34560 | 146 | tools | 0480-tools-1.js |
| revShells | 17608 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17872 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5036 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15470 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12374 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1877 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2872 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1699 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11437 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1884 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2377 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28167 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8810 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2839 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28280 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31717 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1881 | 57 | 2 | keepLine, releaseKept |
| histSel | 1859 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1886 | 8 | 2 | liveCell, liveCellOff |
| page | 2168 | 8 | 2 | setPage, settingsChanged |
| sugData | 13516 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1861 | 5 | 2 | memAdd, memOp |
| backupTip | 38764 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1859 | 4 | 2 | closeNews, showNews |
| fromBand | 1887 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5655 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5655 | 3 | 2 | commit, commitWork |
| skinTip | 38829 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1859 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1886 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1957 | 2 | 2 | autoFold, foldKeys |
| refitT | 863 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 947 | 1 | 2 | openSettings, saveSettings |
| livePending | 1885 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3592 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5655 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12863 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13516 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37462 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38072 | 1 | 2 | fileSaved, saveText |
| S | 912 | 81 | 1 | openSettings |
| NF | 979 | 46 | 1 | applyNumFmt |
| commaMode | 979 | 30 | 1 | applyNumFmt |
| engineReady | 3592 | 11 | 1 | startEngine |
| ansNos | 1717 | 10 | 1 | setAnsNos |
| PRO | 1258 | 6 | 1 | proChanged |
| dualKeys | 2377 | 6 | 1 | applyDualKeys |
| keysFolded | 2421 | 6 | 1 | foldKeys |
| rpnKeys | 2332 | 5 | 1 | buildKeypad |
| histTouching | 1900 | 4 | 1 | histTouchEnd |
| digitsSeen | 29077 | 4 | 1 | digitsMark |
| histReveal | 1890 | 3 | 1 | revealHistLine |
| pinch | 2017 | 3 | 1 | bindPinch |
| engineName | 36976 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1885 | 2 | 1 | showPreview |
| progEl | 2549 | 2 | 1 | progBand |
| rpnEl | 2749 | 2 | 1 | rpnPaint |
| previewTimer | 3592 | 2 | 1 | exprChanged |
| busyTimer | 5655 | 2 | 1 | commitWork |
| flashTimer | 6019 | 2 | 1 | flashRecorded |
| iRad | 15876 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 841 | 1 | — | 0040-settings.js |
| clampText | 842 | 1 | — | 0040-settings.js |
| textFactor | 843 | 1 | — | 0040-settings.js |
| textScale | 844 | 1 | — | 0040-settings.js |
| histScale | 845 | 1 | — | 0040-settings.js |
| wrapMode | 853 | 1 | — | 0040-settings.js |
| wrapChars | 854 | 1 | — | 0040-settings.js |
| applyWrap | 855 | 5 | — | 0040-settings.js |
| applyTextSize | 864 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 880 | 5 | refitT | 0040-settings.js |
| setTextFactor | 887 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 961 | 4 | — | 0050-number-format.js |
| localeFormat | 968 | 11 | — | 0050-number-format.js |
| groupLike | 986 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1001 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1033 | 14 | — | 0050-number-format.js |
| isDigit | 1047 | 1 | — | 0050-number-format.js |
| ungroupDots | 1053 | 5 | — | 0050-number-format.js |
| unApart | 1061 | 1 | — | 0050-number-format.js |
| toInternal | 1062 | 12 | — | 0050-number-format.js |
| basedPoint | 1075 | 1 | — | 0050-number-format.js |
| toDisplay | 1080 | 1 | — | 0050-number-format.js |
| answerDisplay | 1082 | 1 | — | 0050-number-format.js |
| withSigns | 1083 | 7 | — | 0050-number-format.js |
| displayed | 1090 | 8 | — | 0050-number-format.js |
| mathSource | 1115 | 13 | — | 0050-number-format.js |
| commaMath | 1129 | 17 | — | 0050-number-format.js |
| decSign | 1147 | 1 | — | 0050-number-format.js |
| digitSpaces | 1159 | 27 | — | 0050-number-format.js |
| groupedRun | 1189 | 11 | — | 0050-number-format.js |
| barsProblem | 1203 | 5 | — | 0050-number-format.js |
| formatProblem | 1209 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1259 | 8 | — | 0060-pro.js |
| proOffered | 1267 | 1 | — | 0060-pro.js |
| hasPro | 1268 | 1 | — | 0060-pro.js |
| proGate | 1339 | 6 | — | 0060-pro.js |
| maxPrecision | 1345 | 1 | — | 0060-pro.js |
| try3dLeft | 1355 | 4 | — | 0060-pro.js |
| can3d | 1359 | 1 | — | 0060-pro.js |
| may3d | 1361 | 1 | — | 0060-pro.js |
| open3dOk | 1363 | 6 | — | 0060-pro.js |
| startTry3d | 1369 | 6 | — | 0060-pro.js |
| endTry3d | 1376 | 7 | — | 0060-pro.js |
| showTry3d | 1383 | 1 | — | 0060-pro.js |
| trycadLeft | 1388 | 1 | — | 0060-pro.js |
| trycadMark | 1392 | 1 | — | 0060-pro.js |
| trycadWasOn | 1393 | 1 | — | 0060-pro.js |
| cadOk | 1394 | 12 | — | 0060-pro.js |
| endTrycad | 1406 | 6 | — | 0060-pro.js |
| left3d | 1414 | 6 | — | 0060-pro.js |
| reviewApi | 1444 | 4 | — | 0060-pro.js |
| reviewRec | 1448 | 1 | — | 0060-pro.js |
| installTime | 1456 | 6 | — | 0060-pro.js |
| reviewWhy | 1463 | 22 | — | 0060-pro.js |
| reviewMoment | 1486 | 6 | — | 0060-pro.js |
| askReview | 1492 | 6 | — | 0060-pro.js |
| reviewNote | 1498 | 1 | — | 0060-pro.js |
| noteUse | 1504 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1509 | 9 | — | 0060-pro.js |
| reviewDone | 1519 | 7 | — | 0060-pro.js |
| decimalsOnly | 1533 | 1 | — | 0060-pro.js |
| withFraction | 1535 | 1 | — | 0060-pro.js |
| optsFor | 1536 | 4 | — | 0060-pro.js |
| addNotes | 1543 | 4 | — | 0060-pro.js |
| exactBeside | 1550 | 4 | — | 0060-pro.js |
| plainerForms | 1554 | 19 | — | 0060-pro.js |
| engineOpts | 1573 | 7 | — | 0060-pro.js |
| timeLimit | 1604 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1622 | 14 | — | 0070-history.js |
| histLineCheck | 1664 | 16 | — | 0070-history.js |
| validAnsNo | 1680 | 1 | — | 0070-history.js |
| histNoOf | 1698 | 1 | — | 0070-history.js |
| numberLines | 1701 | 6 | histNo | 0070-history.js |
| ansSkip | 1716 | 1 | — | 0070-history.js |
| setAnsNos | 1725 | 4 | ansNos | 0070-history.js |
| ansOf | 1731 | 13 | — | 0070-history.js |
| ansFollowHistory | 1746 | 9 | — | 0070-history.js |
| ansOfNow | 1756 | 7 | — | 0070-history.js |
| keepAsAns | 1765 | 15 | — | 0070-history.js |
| ansAgain | 1780 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1803 | 6 | — | 0070-history.js |
| ansNowAt | 1810 | 6 | — | 0070-history.js |
| toAsk | 1831 | 1 | — | 0070-history.js |
| askUses | 1832 | 16 | — | 0070-history.js |
| saveHistoryNow | 1849 | 1 | — | 0070-history.js |
| trimHistory | 1852 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1911 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1917 | 1 | — | 0080-elements-1.js |
| histUser | 1918 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1919 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1945 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1960 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1971 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1993 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1999 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2018 | 1 | — | 0080-elements-1.js |
| pinchApply | 2021 | 9 | — | 0080-elements-1.js |
| freezeLong | 2034 | 9 | — | 0080-elements-1.js |
| thawLong | 2043 | 1 | — | 0080-elements-1.js |
| bindPinch | 2044 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2154 | 1 | — | 0080-elements-1.js |
| makeKey | 2193 | 46 | — | 0080-elements-1.js |
| bindPress | 2242 | 25 | — | 0080-elements-1.js |
| openVarPop | 2270 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2282 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2288 | 1 | — | 0080-elements-1.js |
| symPage | 2292 | 23 | — | 0080-elements-1.js |
| symFields | 2316 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2333 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2379 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2402 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2403 | 12 | — | 0080-elements-1.js |
| foldKeys | 2422 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2438 | 35 | — | 0080-elements-1.js |
| setPage | 2473 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2486 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2499 | 9 | — | 0080-elements-1.js |
| progOn | 2519 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2520 | 4 | — | 0080-elements-1.js |
| progType | 2525 | 7 | — | 0080-elements-1.js |
| progInt | 2533 | 5 | — | 0080-elements-1.js |
| progParts | 2538 | 11 | — | 0080-elements-1.js |
| progBand | 2550 | 10 | progEl | 0080-elements-1.js |
| progSave | 2560 | 1 | — | 0080-elements-1.js |
| rpnClean | 2576 | 10 | — | 0080-elements-1.js |
| rpnItem | 2587 | 8 | — | 0080-elements-1.js |
| rpnLine | 2596 | 1 | — | 0080-elements-1.js |
| rpnFill | 2598 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2605 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2612 | 1 | — | 0080-elements-1.js |
| rpnSave | 2614 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2615 | 1 | — | 0080-elements-1.js |
| rpnKey | 2619 | 7 | — | 0080-elements-1.js |
| rpnArg | 2629 | 14 | — | 0080-elements-1.js |
| rpnWork | 2646 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2656 | 1 | — | 0080-elements-1.js |
| rpnTake | 2657 | 16 | — | 0080-elements-1.js |
| rpnOp | 2673 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2698 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2709 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2720 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2726 | 7 | — | 0080-elements-1.js |
| rpnShown | 2737 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2750 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2779 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2782 | 6 | — | 0080-elements-1.js |
| progRefresh | 2789 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2794 | 37 | — | 0080-elements-1.js |
| offerUndo | 2840 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2845 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2863 | 6 | — | 0080-elements-1.js |
| nfOpts | 2873 | 1 | — | 0080-elements-1.js |
| tgt | 2877 | 1 | — | 0080-elements-1.js |
| boxed | 2877 | 1 | — | 0080-elements-1.js |
| targetChanged | 2880 | 1 | — | 0080-elements-1.js |
| boxSelected | 2882 | 1 | — | 0080-elements-1.js |
| stepOver | 2884 | 1 | — | 0080-elements-1.js |
| insert | 2885 | 34 | — | 0080-elements-1.js |
| naturalKey | 2924 | 17 | — | 0080-elements-1.js |
| naturalMove | 2943 | 11 | — | 0080-elements-1.js |
| mlOn | 2962 | 1 | — | 0080-elements-1.js |
| mlSetup | 2973 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3004 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3006 | 1 | — | 0080-elements-1.js |
| mlFromField | 3010 | 22 | — | 0080-elements-1.js |
| mlPlain | 3032 | 5 | — | 0080-elements-1.js |
| mlChanged | 3039 | 9 | — | 0080-elements-1.js |
| mlText | 3048 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3049 | 2 | — | 0080-elements-1.js |
| mlWords | 3052 | 5 | — | 0080-elements-1.js |
| mlInsert | 3058 | 14 | — | 0080-elements-1.js |
| mlAction | 3073 | 8 | — | 0080-elements-1.js |
| action | 3081 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3171 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3290 | 14 | — | 0080-elements-1.js |
| autosize | 3304 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3326 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3333 | 15 | — | 0080-elements-1.js |
| revealX | 3348 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3371 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3406 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3407 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3443 | 1 | — | 0086-key-modes.js |
| kmParen | 3445 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3451 | 5 | — | 0086-key-modes.js |
| kmBuild | 3456 | 12 | — | 0086-key-modes.js |
| firstModes | 3469 | 5 | — | 0086-key-modes.js |
| kmTitle | 3474 | 1 | — | 0086-key-modes.js |
| kmChoose | 3475 | 5 | — | 0086-key-modes.js |
| kmSet | 3480 | 4 | — | 0086-key-modes.js |
| kmSync | 3485 | 23 | — | 0086-key-modes.js |
| kmLeave | 3509 | 1 | — | 0086-key-modes.js |
| focusExpr | 3510 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3524 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3543 | 9 | — | 0090-elements-2.js |
| givenExpr | 3559 | 23 | — | 0090-elements-2.js |
| normalizeField | 3582 | 7 | — | 0090-elements-2.js |
| noteField | 3599 | 9 | — | 0090-elements-2.js |
| stepField | 3608 | 13 | — | 0090-elements-2.js |
| syncTyping | 3623 | 1 | — | 0090-elements-2.js |
| exprChanged | 3624 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3645 | 1 | — | 0090-elements-2.js |
| asRead | 3646 | 1 | — | 0090-elements-2.js |
| treeProblem | 3648 | 23 | — | 0090-elements-2.js |
| isOpen | 3672 | 1 | — | 0090-elements-2.js |
| updateMathView | 3676 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3709 | 9 | — | 0090-elements-2.js |
| mathMarks | 3721 | 9 | — | 0090-elements-2.js |
| naturalSource | 3734 | 8 | — | 0090-elements-2.js |
| revealAt | 3742 | 10 | — | 0090-elements-2.js |
| revealIn | 3753 | 5 | — | 0090-elements-2.js |
| inputNotes | 3804 | 72 | — | 0090-elements-2.js |
| withNotes | 3878 | 10 | — | 0090-elements-2.js |
| previewFor | 3890 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3915 | 9 | — | 0090-elements-2.js |
| previewRefs | 3927 | 9 | — | 0090-elements-2.js |
| stopPreview | 3938 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3939 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3978 | 17 | — | 0090-elements-2.js |
| resultOf | 3997 | 1 | — | 0090-elements-2.js |
| shownText | 3998 | 6 | — | 0090-elements-2.js |
| displayResult | 4004 | 7 | — | 0090-elements-2.js |
| copyResultText | 4013 | 5 | — | 0090-elements-2.js |
| latexOf | 4021 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4055 | 20 | — | 0090-elements-2.js |
| ungroupText | 4077 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4083 | 4 | — | 0090-elements-2.js |
| resultText | 4087 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4098 | 40 | — | 0090-elements-2.js |
| supText | 4151 | 1 | — | 0090-elements-2.js |
| topApprox | 4153 | 13 | — | 0090-elements-2.js |
| answerWords | 4169 | 6 | — | 0090-elements-2.js |
| resultLines | 4176 | 7 | — | 0090-elements-2.js |
| hasUnits | 4184 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4190 | 7 | — | 0090-elements-2.js |
| numberNodes | 4200 | 41 | — | 0090-elements-2.js |
| plainInto | 4242 | 14 | — | 0090-elements-2.js |
| groupText | 4262 | 14 | — | 0090-elements-2.js |
| mathWords | 4280 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4344 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4375 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4412 | 7 | — | 0090-elements-2.js |
| showResult | 4419 | 20 | — | 0090-elements-2.js |
| showReply | 4439 | 1 | — | 0090-elements-2.js |
| fitLines | 4442 | 34 | — | 0090-elements-2.js |
| isMathWord | 4479 | 1 | — | 0090-elements-2.js |
| mathResult | 4482 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4693 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4694 | 6 | — | 0090-elements-2.js |
| argName | 4780 | 8 | — | 0090-elements-2.js |
| argNames | 4788 | 1 | — | 0090-elements-2.js |
| kindText | 4789 | 7 | — | 0090-elements-2.js |
| localMessage | 4798 | 16 | — | 0090-elements-2.js |
| sayable | 4822 | 1 | — | 0090-elements-2.js |
| POLE | 4823 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4824 | 1 | — | 0090-elements-2.js |
| typedCall | 4826 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4830 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4841 | 1 | — | 0100-giac-1.js |
| casKind | 4845 | 4 | — | 0100-giac-1.js |
| lateReply | 4849 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4851 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4864 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4865 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4875 | 7 | — | 0100-giac-1.js |
| casHint | 4883 | 13 | — | 0100-giac-1.js |
| casLoad | 4899 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4903 | 9 | — | 0100-giac-1.js |
| casFailText | 4914 | 1 | — | 0100-giac-1.js |
| casPlain | 4921 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4922 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4927 | 6 | — | 0100-giac-1.js |
| casChecks | 4936 | 1 | — | 0100-giac-1.js |
| casSame | 4937 | 1 | — | 0100-giac-1.js |
| casClose | 4937 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4938 | 1 | — | 0100-giac-1.js |
| casCheck | 4938 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4945 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4975 | 21 | — | 0100-giac-1.js |
| casAngled | 5001 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5007 | 16 | — | 0100-giac-1.js |
| casSigned | 5026 | 9 | — | 0100-giac-1.js |
| casTry | 5036 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5184 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5207 | 64 | — | 0100-giac-1.js |
| whyNone | 5272 | 6 | — | 0100-giac-1.js |
| topArgs | 5279 | 10 | — | 0100-giac-1.js |
| orderNote | 5291 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5294 | 1 | — | 0100-giac-1.js |
| engineForm | 5295 | 1 | — | 0100-giac-1.js |
| exactAgain | 5306 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5317 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5355 | 15 | — | 0100-giac-1.js |
| quantityName | 5370 | 1 | — | 0100-giac-1.js |
| dimText | 5372 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5384 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5394 | 11 | — | 0100-giac-1.js |
| targetOf | 5406 | 19 | — | 0100-giac-1.js |
| dimSum | 5426 | 1 | — | 0100-giac-1.js |
| powersOf | 5427 | 1 | — | 0100-giac-1.js |
| sourceOf | 5429 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5448 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5449 | 1 | — | 0100-giac-1.js |
| otherKind | 5450 | 1 | — | 0100-giac-1.js |
| nearKind | 5453 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5505 | 25 | — | 0100-giac-1.js |
| showPreview | 5538 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5550 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5551 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5552 | 39 | — | 0100-giac-1.js |
| inchHint | 5594 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5608 | 1 | — | 0100-giac-1.js |
| symbolNote | 5611 | 21 | — | 0100-giac-1.js |
| inNote | 5633 | 4 | — | 0100-giac-1.js |
| inchNote | 5637 | 10 | — | 0100-giac-1.js |
| cutMessage | 5648 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5670 | 1 | — | 0100-giac-1.js |
| fieldStep | 5671 | 1 | — | 0100-giac-1.js |
| later | 5672 | 1 | — | 0100-giac-1.js |
| waits | 5673 | 1 | — | 0100-giac-1.js |
| commit | 5694 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5713 | 7 | — | 0100-giac-1.js |
| exactCame | 5723 | 3 | — | 0100-giac-1.js |
| commitWork | 5726 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6011 | 1 | — | 0100-giac-1.js |
| keptStale | 6012 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6016 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6020 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6030 | 12 | — | 0100-giac-1.js |
| keepLine | 6042 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6083 | 20 | — | 0100-giac-1.js |
| releaseKept | 6105 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6137 | 1 | — | 0100-giac-1.js |
| keptCut | 6144 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6195 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6220 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6253 | 16 | — | 0100-giac-1.js |
| definitionKept | 6271 | 23 | — | 0100-giac-1.js |
| definitionMade | 6294 | 11 | — | 0100-giac-1.js |
| setInput | 6305 | 12 | — | 0100-giac-1.js |
| hasAns | 6323 | 1 | — | 0110-giac-2.js |
| ansResolved | 6324 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6345 | 7 | — | 0110-giac-2.js |
| announce | 6377 | 7 | — | 0110-giac-2.js |
| formBoxes | 6410 | 1 | — | 0110-giac-2.js |
| cfRow | 6412 | 1 | — | 0110-giac-2.js |
| cfCol | 6413 | 1 | — | 0110-giac-2.js |
| cfOp | 6414 | 1 | — | 0110-giac-2.js |
| cfBig | 6415 | 1 | — | 0110-giac-2.js |
| cfT | 6416 | 1 | — | 0110-giac-2.js |
| cfLbl | 6417 | 1 | — | 0110-giac-2.js |
| textWidth | 6517 | 1 | — | 0110-giac-2.js |
| cfTeX | 6519 | 1 | — | 0110-giac-2.js |
| renderTeX | 6520 | 4 | — | 0110-giac-2.js |
| scanBox | 6528 | 11 | — | 0110-giac-2.js |
| boxText | 6540 | 5 | — | 0110-giac-2.js |
| asUnknown | 6548 | 5 | — | 0110-giac-2.js |
| formUnknown | 6556 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6558 | 9 | — | 0110-giac-2.js |
| formVar | 6568 | 5 | — | 0110-giac-2.js |
| formValue | 6573 | 10 | — | 0110-giac-2.js |
| eqNames | 6584 | 4 | — | 0110-giac-2.js |
| countEq | 6588 | 1 | — | 0110-giac-2.js |
| formProblems | 6590 | 36 | — | 0110-giac-2.js |
| formMissing | 6627 | 9 | — | 0110-giac-2.js |
| openForm | 6637 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6760 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6822 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6846 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6896 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6900 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6935 | 7 | — | 0110-giac-2.js |
| showCellPos | 6942 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6947 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6976 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6986 | 1 | — | 0110-giac-2.js |
| buildEquations | 6987 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7021 | 2 | — | 0110-giac-2.js |
| removeEquation | 7023 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7034 | 6 | — | 0110-giac-2.js |
| eqSide | 7041 | 5 | — | 0110-giac-2.js |
| solveExpr | 7046 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7060 | 4 | — | 0110-giac-2.js |
| closeForm | 7064 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7076 | 4 | — | 0110-giac-2.js |
| focusBox | 7083 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7092 | 11 | — | 0110-giac-2.js |
| formEnter | 7106 | 17 | — | 0110-giac-2.js |
| formChanged | 7123 | 68 | — | 0110-giac-2.js |
| revealResult | 7195 | 14 | — | 0110-giac-2.js |
| formInsert | 7210 | 17 | — | 0110-giac-2.js |
| formCalculate | 7227 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7260 | 8 | — | 0110-giac-2.js |
| formRestore | 7268 | 8 | — | 0110-giac-2.js |
| formRemember | 7277 | 19 | — | 0110-giac-2.js |
| keepDraft | 7299 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7304 | 5 | — | 0110-giac-2.js |
| formStep | 7310 | 14 | — | 0110-giac-2.js |
| formClear | 7324 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7335 | 23 | — | 0110-giac-2.js |
| matrixCells | 7359 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7369 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7382 | 8 | — | 0110-giac-2.js |
| tableIn | 7399 | 18 | — | 0110-giac-2.js |
| splitRow | 7417 | 1 | — | 0110-giac-2.js |
| pasteValue | 7433 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7441 | 10 | — | 0110-giac-2.js |
| pastedValues | 7452 | 7 | — | 0110-giac-2.js |
| pastedCells | 7460 | 8 | — | 0110-giac-2.js |
| pasteText | 7470 | 6 | — | 0110-giac-2.js |
| clipApi | 7479 | 1 | — | 0110-giac-2.js |
| clipShow | 7482 | 4 | — | 0110-giac-2.js |
| clipLook | 7486 | 8 | — | 0110-giac-2.js |
| clipPaste | 7494 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7507 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7576 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7585 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7614 | 27 | — | 0110-giac-2.js |
| parseBlock | 7642 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7656 | 21 | — | 0110-giac-2.js |
| formPaste | 7677 | 28 | — | 0110-giac-2.js |
| splitTop | 7707 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7718 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7761 | 9 | — | 0110-giac-2.js |
| hasX | 7776 | 1 | — | 0110-giac-2.js |
| r6 | 7777 | 1 | — | 0110-giac-2.js |
| eqVars | 7778 | 4 | — | 0110-giac-2.js |
| formGraphable | 7782 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7802 | 12 | — | 0110-giac-2.js |
| around | 7814 | 1 | — | 0110-giac-2.js |
| pairText | 7815 | 1 | — | 0110-giac-2.js |
| formGraph | 7816 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7900 | 11 | — | 0120-giac-3.js |
| plotSystem | 7912 | 15 | — | 0120-giac-3.js |
| matrixRows | 7938 | 15 | — | 0120-giac-3.js |
| graphRoute | 7953 | 39 | — | 0120-giac-3.js |
| graphOf | 7992 | 23 | — | 0120-giac-3.js |
| graphLabel | 8016 | 2 | — | 0120-giac-3.js |
| plottable | 8023 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8032 | 1 | — | 0120-giac-3.js |
| beforeClose | 8034 | 4 | — | 0120-giac-3.js |
| selectBox | 8040 | 17 | — | 0120-giac-3.js |
| firstPart | 8059 | 1 | — | 0120-giac-3.js |
| referenceParts | 8073 | 1 | — | 0120-giac-3.js |
| referenceText | 8074 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8075 | 1 | — | 0120-giac-3.js |
| lineRefs | 8077 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8078 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8105 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8127 | 1 | — | 0120-giac-3.js |
| asValue | 8130 | 1 | — | 0120-giac-3.js |
| refsPut | 8132 | 23 | — | 0120-giac-3.js |
| putAns | 8161 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8172 | 1 | — | 0120-giac-3.js |
| isOwnName | 8183 | 1 | — | 0120-giac-3.js |
| ansApart | 8184 | 1 | — | 0120-giac-3.js |
| ansFixed | 8185 | 12 | — | 0120-giac-3.js |
| ansNot | 8197 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8211 | 1 | — | 0120-giac-3.js |
| hasConstant | 8244 | 4 | — | 0120-giac-3.js |
| rowValue | 8249 | 9 | — | 0120-giac-3.js |
| insertText | 8262 | 1 | — | 0120-giac-3.js |
| wrapValue | 8263 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8266 | 7 | — | 0120-giac-3.js |
| roundHowText | 8274 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8280 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8286 | 1 | — | 0120-giac-3.js |
| sureZeros | 8291 | 5 | — | 0120-giac-3.js |
| farFrom | 8297 | 8 | — | 0120-giac-3.js |
| halfUlp | 8306 | 1 | — | 0120-giac-3.js |
| keptValue | 8314 | 10 | — | 0120-giac-3.js |
| applyUnc | 8326 | 1 | — | 0120-giac-3.js |
| settlePM | 8331 | 1 | — | 0120-giac-3.js |
| settleUnc | 8336 | 23 | — | 0120-giac-3.js |
| pmRight | 8376 | 1 | — | 0120-giac-3.js |
| lossKind | 8377 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8392 | 1 | — | 0120-giac-3.js |
| lossFound | 8396 | 18 | — | 0120-giac-3.js |
| settleLoss | 8416 | 35 | — | 0120-giac-3.js |
| lossPreview | 8453 | 6 | — | 0120-giac-3.js |
| decParts | 8461 | 1 | — | 0120-giac-3.js |
| sigDigits | 8463 | 1 | — | 0120-giac-3.js |
| roundSig | 8465 | 1 | — | 0120-giac-3.js |
| decAgree | 8467 | 1 | — | 0120-giac-3.js |
| curPrecision | 8469 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8473 | 1 | — | 0120-giac-3.js |
| ansBack | 8489 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8507 | 1 | — | 0120-giac-3.js |
| bigGet | 8513 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8516 | 1 | — | 0120-giac-3.js |
| bigTried | 8517 | 1 | — | 0120-giac-3.js |
| hpGet | 8518 | 1 | — | 0120-giac-3.js |
| selUnc | 8522 | 5 | — | 0120-giac-3.js |
| lineUsable | 8528 | 1 | — | 0120-giac-3.js |
| refApprox | 8530 | 7 | — | 0120-giac-3.js |
| refineRefs | 8541 | 36 | — | 0120-giac-3.js |
| askExact | 8587 | 8 | — | 0120-giac-3.js |
| askValue | 8595 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8609 | 23 | — | 0120-giac-3.js |
| knowSure | 8634 | 26 | — | 0120-giac-3.js |
| sureRefs | 8661 | 6 | — | 0120-giac-3.js |
| lineAgain | 8672 | 1 | — | 0120-giac-3.js |
| ungrouped | 8673 | 1 | — | 0120-giac-3.js |
| bigExact | 8674 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8715 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8727 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8733 | 4 | — | 0120-giac-3.js |
| insertResult | 8738 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8777 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8786 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8788 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8794 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8795 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8803 | 1 | — | 0120-giac-3.js |
| renderHistory | 8811 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8850 | 4 | — | 0120-giac-3.js |
| drawOlder | 8854 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8869 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8873 | 12 | — | 0120-giac-3.js |
| historyItem | 8886 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8949 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8975 | 16 | — | 0120-giac-3.js |
| oneItems | 8998 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8999 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9000 | 11 | — | 0120-giac-3.js |
| oneLines | 9011 | 14 | — | 0120-giac-3.js |
| edgeFade | 9027 | 6 | — | 0120-giac-3.js |
| fadeSel | 9037 | 1 | — | 0120-giac-3.js |
| fadesIn | 9038 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9051 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9063 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9094 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9146 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9147 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9155 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9190 | 1 | — | 0120-giac-3.js |
| historyMenu | 9191 | 93 | — | 0120-giac-3.js |
| functionOfX | 9287 | 8 | — | 0120-giac-3.js |
| outerParens | 9296 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9315 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9374 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9384 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9394 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9407 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9412 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9424 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9426 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9439 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9442 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9462 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9468 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9469 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9476 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9506 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9507 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9511 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9529 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9647 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9695 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9886 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9948 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9983 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10004 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11118 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11132 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11135 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11141 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11142 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11159 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11163 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11164 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11176 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11186 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11248 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11288 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11421 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11463 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11470 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11471 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11483 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11484 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11485 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11486 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11492 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11518 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11532 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11539 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11555 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11624 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11666 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11675 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11684 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11693 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11703 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11719 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11727 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11733 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11749 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11754 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11766 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11767 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11769 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11772 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11778 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11791 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11792 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11794 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11801 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11819 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11830 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11835 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11856 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11866 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11876 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11883 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11891 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11892 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11941 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11945 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11955 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12004 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12022 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12023 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12024 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12025 | 1 | — | 0150-a-line-of-the.js |
| namesAt | 12027 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12034 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12037 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12050 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12052 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12063 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12071 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12099 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12101 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12115 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12131 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12165 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12179 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12186 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12187 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12199 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12204 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12366 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12376 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12394 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12403 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12424 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12430 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12451 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12457 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12467 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12482 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12514 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12519 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12558 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12588 | 4 | — | 0150-a-line-of-the.js |
| layers | 12592 | 17 | — | 0150-a-line-of-the.js |
| panel | 12611 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12656 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12731 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12739 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12756 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12807 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12837 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12864 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12869 | 14 | — | 0160-examples.js |
| runStarter | 12883 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12893 | 1 | — | 0160-examples.js |
| useExample | 13035 | 4 | — | 0160-examples.js |
| openExamples | 13039 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13075 | 8 | — | 0170-catalogs.js |
| readCatalog | 13083 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13137 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13145 | 7 | — | 0170-catalogs.js |
| catName | 13193 | 1 | — | 0170-catalogs.js |
| openCatalog | 13355 | 68 | — | 0170-catalogs.js |
| localName | 13428 | 8 | — | 0170-catalogs.js |
| catalogRow | 13436 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13476 | 6 | — | 0170-catalogs.js |
| argSep | 13484 | 1 | — | 0170-catalogs.js |
| syntaxText | 13485 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13496 | 4 | — | 0170-catalogs.js |
| useItem | 13500 | 5 | — | 0170-catalogs.js |
| unitText | 13543 | 5 | — | 0170-catalogs.js |
| loadSugData | 13548 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13555 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13583 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13599 | 15 | — | 0170-catalogs.js |
| unitsIn | 13616 | 14 | — | 0170-catalogs.js |
| unitNote | 13630 | 1 | — | 0170-catalogs.js |
| conversionChips | 13660 | 13 | — | 0170-catalogs.js |
| nameChips | 13675 | 40 | — | 0170-catalogs.js |
| unitCategory | 13716 | 4 | — | 0170-catalogs.js |
| showSuggest | 13720 | 11 | — | 0170-catalogs.js |
| applySuggest | 13732 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13759 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13801 | 62 | — | 0170-catalogs.js |
| argContext | 13869 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13887 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13924 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13956 | 1 | — | 0180-plot.js |
| topParts | 13958 | 12 | — | 0180-plot.js |
| topEquals | 13971 | 9 | — | 0180-plot.js |
| polarText | 13981 | 1 | — | 0180-plot.js |
| lineItems | 13983 | 28 | — | 0180-plot.js |
| equal2dKey | 14015 | 1 | — | 0180-plot.js |
| equal2dFor | 14016 | 9 | — | 0180-plot.js |
| plotItems | 14025 | 7 | — | 0180-plot.js |
| itemDefines | 14035 | 1 | — | 0180-plot.js |
| boxKind | 14050 | 1 | — | 0180-plot.js |
| tRange | 14052 | 1 | — | 0180-plot.js |
| sampleCurve | 14054 | 28 | — | 0180-plot.js |
| marchCells | 14084 | 48 | — | 0180-plot.js |
| gridAxis | 14132 | 1 | — | 0180-plot.js |
| computeImplicit | 14134 | 50 | — | 0180-plot.js |
| implicitWindow | 14185 | 8 | — | 0180-plot.js |
| shownExpr | 14196 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14208 | 1 | — | 0190-sliders.js |
| fkLetters | 14211 | 4 | — | 0190-sliders.js |
| sliderLetters | 14215 | 10 | — | 0190-sliders.js |
| withSliders | 14226 | 4 | — | 0190-sliders.js |
| sliderOf | 14233 | 9 | — | 0190-sliders.js |
| sliderSet | 14242 | 5 | — | 0190-sliders.js |
| sliderValues | 14247 | 5 | — | 0190-sliders.js |
| sliderShown | 14252 | 1 | — | 0190-sliders.js |
| sliderBox | 14255 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14383 | 22 | — | 0190-sliders.js |
| sliderGif | 14407 | 39 | — | 0190-sliders.js |
| frameWithBand | 14447 | 12 | — | 0190-sliders.js |
| closedCurve | 14461 | 6 | — | 0190-sliders.js |
| selfCrossings | 14473 | 35 | — | 0190-sliders.js |
| crossesItself | 14508 | 40 | — | 0190-sliders.js |
| polarCover | 14557 | 42 | — | 0190-sliders.js |
| overlapShare | 14599 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14639 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14670 | 1 | — | 0190-sliders.js |
| curveValue | 14671 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14692 | 23 | — | 0190-sliders.js |
| computeCurves | 14715 | 12 | — | 0190-sliders.js |
| curvesBox | 14728 | 8 | — | 0190-sliders.js |
| drawCurves | 14736 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14756 | 10 | — | 0190-sliders.js |
| openPlot | 14766 | 213 | — | 0190-sliders.js |
| openPlotWith | 14987 | 30 | — | 0190-sliders.js |
| askEngine | 15022 | 4 | — | 0190-sliders.js |
| askNumber | 15031 | 4 | — | 0190-sliders.js |
| askText | 15037 | 1 | — | 0190-sliders.js |
| withoutC | 15041 | 8 | — | 0190-sliders.js |
| applyPending | 15050 | 45 | — | 0190-sliders.js |
| compute | 15095 | 98 | — | 0190-sliders.js |
| autoView | 15193 | 50 | — | 0190-sliders.js |
| ctlRoom | 15244 | 4 | — | 0190-sliders.js |
| withoutRoom | 15249 | 5 | — | 0190-sliders.js |
| gifRoom | 15255 | 5 | — | 0190-sliders.js |
| niceStep | 15260 | 6 | — | 0190-sliders.js |
| fmt | 15267 | 7 | — | 0190-sliders.js |
| gridValues | 15276 | 8 | — | 0190-sliders.js |
| viewOk | 15285 | 4 | — | 0190-sliders.js |
| draw | 15289 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15400 | 27 | — | 0190-sliders.js |
| shortValue | 15429 | 10 | — | 0190-sliders.js |
| zoom | 15439 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15470 | 134 | — | 0190-sliders.js |
| showPoint | 15604 | 22 | — | 0190-sliders.js |
| setItems | 15627 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15659 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15707 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15708 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15713 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15729 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15733 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15734 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15749 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15778 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15788 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15813 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15874 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15879 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15880 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15882 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15886 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15897 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15908 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15918 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15944 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15962 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15986 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15998 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16010 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16020 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16040 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16063 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16071 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16073 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16087 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16115 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16121 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16136 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16144 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16146 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16166 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16189 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16195 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16202 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16224 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16255 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16261 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16271 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16303 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16323 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16325 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16335 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16353 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16361 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16368 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16385 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16397 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16410 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16412 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16417 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16423 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16424 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16426 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16427 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16434 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16444 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16452 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16504 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16509 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16517 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16532 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16564 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16633 | 65 | — | 0230-area.js |
| syncAreaBox | 16699 | 8 | — | 0230-area.js |
| setAreaOpen | 16709 | 11 | — | 0230-area.js |
| revToggled | 16722 | 11 | — | 0230-area.js |
| revFailed | 16741 | 6 | — | 0230-area.js |
| revLit | 16747 | 1 | — | 0230-area.js |
| revTo3d | 16748 | 25 | — | 0230-area.js |
| revHint | 16775 | 13 | — | 0230-area.js |
| revReady | 16790 | 7 | — | 0230-area.js |
| buildShapes | 16801 | 27 | — | 0230-area.js |
| buildShapes2d | 16828 | 1 | — | 0230-area.js |
| drawShape2d | 16831 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16843 | 23 | — | 0230-area.js |
| areaG | 16866 | 1 | — | 0230-area.js |
| areaTyped | 16870 | 1 | — | 0230-area.js |
| areaPairChanged | 16871 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16943 | 16 | — | 0230-area.js |
| findCrossings | 16963 | 44 | — | 0230-area.js |
| crossingsOver | 17010 | 12 | — | 0230-area.js |
| niceNumber | 17024 | 14 | — | 0230-area.js |
| short | 17038 | 1 | — | 0230-area.js |
| splitRoots | 17040 | 8 | — | 0230-area.js |
| computeArea | 17051 | 12 | — | 0230-area.js |
| areaNotDrawn | 17064 | 10 | — | 0230-area.js |
| areaKey | 17075 | 4 | — | 0230-area.js |
| showAreaMode | 17079 | 7 | — | 0230-area.js |
| setAreaMode | 17086 | 11 | — | 0230-area.js |
| revealArea | 17098 | 9 | — | 0230-area.js |
| computeAreaOnly | 17108 | 95 | — | 0230-area.js |
| seriesY | 17205 | 11 | — | 0230-area.js |
| drawArea | 17216 | 88 | — | 0230-area.js |
| fmtK | 17305 | 5 | — | 0230-area.js |
| revState | 17311 | 4 | — | 0230-area.js |
| revUndoable | 17315 | 12 | — | 0230-area.js |
| revRestore | 17327 | 7 | — | 0230-area.js |
| revOpen | 17335 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17354 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17355 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17357 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17362 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17374 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17377 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17390 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17405 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17454 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17461 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17468 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17479 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17502 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17523 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17537 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17547 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17551 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17606 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17608 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17754 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17781 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17872 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18018 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18050 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18063 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18079 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18080 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18082 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18094 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18107 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18114 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18118 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18129 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18335 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18352 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18518 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18536 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18539 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18563 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18583 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18590 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18615 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18628 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18694 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18807 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18842 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18855 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18885 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18907 | 1 | — | 0260-volume.js |
| shapeTo3d | 18909 | 7 | — | 0260-volume.js |
| buildVolume3d | 18916 | 146 | — | 0260-volume.js |
| volumeAuto | 19064 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19076 | 7 | — | 0260-volume.js |
| drawSphere | 19085 | 26 | — | 0260-volume.js |
| clearVolume | 19112 | 8 | — | 0260-volume.js |
| setVolumeShade | 19122 | 15 | — | 0260-volume.js |
| solidNow | 19145 | 7 | — | 0260-volume.js |
| showSolidValues | 19152 | 17 | — | 0260-volume.js |
| solidRefresh | 19170 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19175 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19182 | 30 | — | 0260-volume.js |
| volumeSetup | 19213 | 10 | — | 0260-volume.js |
| realRegion | 19233 | 10 | — | 0260-volume.js |
| findRealRegion | 19243 | 58 | — | 0260-volume.js |
| signChanges | 19302 | 9 | — | 0260-volume.js |
| polar | 19311 | 1 | — | 0260-volume.js |
| regionExpr | 19314 | 6 | — | 0260-volume.js |
| regionNumeric | 19322 | 10 | — | 0260-volume.js |
| regionDigits | 19333 | 1 | — | 0260-volume.js |
| regionExact | 19339 | 1 | — | 0260-volume.js |
| regionIntegral | 19342 | 8 | — | 0260-volume.js |
| aboutValue | 19351 | 1 | — | 0260-volume.js |
| computeVolume | 19354 | 32 | — | 0260-volume.js |
| encOffer | 19389 | 9 | — | 0260-volume.js |
| computeSurface | 19400 | 71 | — | 0260-volume.js |
| encD | 19494 | 1 | — | 0260-volume.js |
| encGrid | 19496 | 5 | — | 0260-volume.js |
| encParts | 19502 | 22 | — | 0260-volume.js |
| encEdge | 19526 | 14 | — | 0260-volume.js |
| nearSimples | 19541 | 12 | — | 0260-volume.js |
| nearSimple | 19553 | 1 | — | 0260-volume.js |
| shiftSq | 19555 | 1 | — | 0260-volume.js |
| encValues | 19557 | 1 | — | 0260-volume.js |
| encRound | 19559 | 39 | — | 0260-volume.js |
| encRect | 19600 | 33 | — | 0260-volume.js |
| encSum | 19635 | 28 | — | 0260-volume.js |
| encNumeric | 19665 | 6 | — | 0260-volume.js |
| encText | 19672 | 12 | — | 0260-volume.js |
| encExpr | 19686 | 13 | — | 0260-volume.js |
| encIntegral | 19701 | 20 | — | 0260-volume.js |
| encRegion | 19724 | 34 | — | 0260-volume.js |
| computeEnclosed | 19759 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19849 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19850 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19863 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19875 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19896 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19898 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19998 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20071 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20088 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20088 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20090 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20098 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20113 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20121 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20127 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20162 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20172 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20184 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20268 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20274 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20283 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20362 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20364 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20373 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20398 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20429 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20495 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20515 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20528 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20539 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20540 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20546 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20604 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20605 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20605 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20606 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20607 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20608 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20646 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20661 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20667 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20691 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20700 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20735 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20742 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20745 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20752 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20770 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20777 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20805 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20812 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20817 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20818 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21008 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21021 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21071 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21079 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21095 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21129 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21147 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21148 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21155 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21161 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21173 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21178 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21193 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21212 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21233 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21283 | 10 | — | 0290-3d-plot-1.js |
| labText | 21294 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21297 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21298 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21309 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21324 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21329 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21348 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21363 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21392 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21394 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21396 | 1 | — | 0290-3d-plot-1.js |
| digits | 21398 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21408 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21412 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21419 | 29 | — | 0290-3d-plot-1.js |
| digText | 21449 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21458 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21460 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21462 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21466 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21478 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21558 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21567 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21583 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21590 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21763 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21790 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21819 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21840 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21852 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21865 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21878 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21936 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21939 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21968 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22046 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22077 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22118 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22163 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22170 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22176 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22185 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22190 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22196 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22197 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22198 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22202 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22203 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22204 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22212 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22264 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22288 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22345 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22375 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22408 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22432 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22439 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22498 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22505 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22716 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22735 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22778 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22781 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22782 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22784 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22788 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22794 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22909 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22958 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22978 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23113 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23126 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23183 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23304 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23469 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23512 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23713 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23734 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23736 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23747 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23766 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23797 | 1 | — | 0310-3d-plot-3.js |
| pp | 23799 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23802 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23809 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23819 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23826 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23864 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23904 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23912 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23919 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23949 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23951 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23958 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23975 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23989 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24064 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24179 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24249 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24278 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24331 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24356 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24415 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24427 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24679 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24683 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25470 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25483 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25504 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25535 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25755 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25756 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25758 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25767 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25768 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25770 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25773 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25774 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25780 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25792 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25805 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25838 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25852 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25872 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25895 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25919 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25939 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25956 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25961 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25967 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25981 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25982 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25999 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26025 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26039 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26063 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26076 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26103 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26646 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26652 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26656 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26657 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26658 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26664 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26683 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26741 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26745 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26751 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26759 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26772 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26977 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27034 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27037 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27040 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27041 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27042 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27068 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27075 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27087 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27096 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27116 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27139 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27145 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27149 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27168 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27206 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27250 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27284 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27286 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27287 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27293 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27295 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27307 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27320 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27332 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27343 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27362 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27375 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27397 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27404 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27416 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27421 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27466 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27494 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27509 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27557 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27805 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27830 | 14 | — | 0380-user-definitions.js |
| noteNames | 27845 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27864 | 8 | — | 0380-user-definitions.js |
| noArgument | 27873 | 1 | — | 0380-user-definitions.js |
| savedForm | 27875 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27880 | 30 | — | 0380-user-definitions.js |
| renameDef | 27914 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27925 | 5 | — | 0380-user-definitions.js |
| defsNow | 27963 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27969 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27985 | 1 | — | 0380-user-definitions.js |
| openDefs | 27986 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28141 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28149 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28168 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28196 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28206 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28207 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28216 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28227 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28237 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28281 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28302 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28314 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28327 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28340 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28341 | 28 | — | 0400-history-search-selection.js |
| selKey | 28374 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28375 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28399 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28424 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28432 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28461 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28469 | 12 | — | 0400-history-search-selection.js |
| selMore | 28481 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28554 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28559 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28571 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28572 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28588 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28597 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28627 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28641 | 7 | — | 0410-memory-keys.js |
| showMemory | 28648 | 10 | — | 0410-memory-keys.js |
| memOp | 28664 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28683 | 1 | — | 0410-memory-keys.js |
| memRecall | 28692 | 3 | — | 0410-memory-keys.js |
| memAdd | 28697 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28767 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28781 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28798 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28803 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28820 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28830 | 5 | — | 0420-what-is-new.js |
| CARDS | 28837 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28845 | 5 | — | 0420-what-is-new.js |
| closeNews | 28852 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28853 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28897 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28920 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28921 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28924 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28935 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28937 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28966 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28976 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28981 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28990 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29040 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29042 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29058 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29068 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29078 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29086 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29088 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29109 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29131 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29149 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29158 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29175 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29178 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29184 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29193 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29203 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29214 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29239 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29243 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29250 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29271 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29272 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29286 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29292 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29298 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29313 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29417 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29424 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29452 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29458 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29467 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29474 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29481 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29483 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29489 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29494 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29499 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29500 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29501 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29510 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29515 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29526 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29533 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29557 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29560 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29577 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29608 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29615 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29618 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29621 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29625 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29636 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29655 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29877 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29894 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29896 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29904 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29908 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29915 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29924 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29931 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29938 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29961 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29962 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29966 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29978 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29992 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30054 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30087 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30174 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30187 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30224 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30226 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30228 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30231 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30238 | 1 | — | 0440-everyday-calculations.js |
| grown | 30241 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30243 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30322 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30324 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30363 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30373 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30379 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30382 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30386 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30386 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30389 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30394 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30411 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30412 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30416 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30475 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30485 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30495 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30593 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30667 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30716 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30793 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30837 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30847 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30907 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30916 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30936 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30937 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30938 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30940 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30943 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30944 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30990 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31009 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31015 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31021 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31068 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31084 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31086 | 5 | — | 0460-statistics-1.js |
| statNum | 31092 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31107 | 5 | — | 0460-statistics-1.js |
| statVal | 31116 | 4 | — | 0460-statistics-1.js |
| statPlain | 31128 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31139 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31151 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31163 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31176 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31183 | 4 | — | 0460-statistics-1.js |
| statMedian | 31193 | 1 | — | 0460-statistics-1.js |
| statSum | 31197 | 5 | — | 0460-statistics-1.js |
| statOne | 31203 | 17 | — | 0460-statistics-1.js |
| allSame | 31223 | 1 | — | 0460-statistics-1.js |
| statLine | 31226 | 17 | — | 0460-statistics-1.js |
| statR2 | 31245 | 10 | — | 0460-statistics-1.js |
| statModels | 31256 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31373 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31387 | 1 | — | 0460-statistics-1.js |
| notePut | 31388 | 1 | — | 0460-statistics-1.js |
| noteSum | 31389 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31390 | 21 | — | 0460-statistics-1.js |
| slipKey | 31439 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31441 | 155 | — | 0460-statistics-1.js |
| importDecode | 31611 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31629 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31650 | 7 | — | 0460-statistics-1.js |
| importParse | 31658 | 33 | — | 0460-statistics-1.js |
| importFailText | 31691 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31704 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31719 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31795 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31819 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31825 | 2 | — | 0460-statistics-1.js |
| noteWord | 31829 | 1 | — | 0460-statistics-1.js |
| noteUses | 31831 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31845 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32534 | 9 | — | 0470-statistics-2.js |
| DISTS | 32544 | 7 | — | 0470-statistics-2.js |
| distCheck | 32553 | 7 | — | 0470-statistics-2.js |
| distPdf | 32561 | 14 | — | 0470-statistics-2.js |
| distMoments | 32596 | 7 | — | 0470-statistics-2.js |
| distRange | 32603 | 8 | — | 0470-statistics-2.js |
| distExpr | 32617 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32634 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32677 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32705 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32721 | 8 | — | 0470-statistics-2.js |
| tickNum | 32729 | 1 | — | 0470-statistics-2.js |
| binStep | 32733 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32744 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32746 | 1 | — | 0470-statistics-2.js |
| statsNow | 32752 | 1 | — | 0470-statistics-2.js |
| statsWith | 32759 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32771 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32794 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32808 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33559 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33565 | 5 | — | 0470-statistics-2.js |
| unitKind | 33580 | 1 | — | 0470-statistics-2.js |
| convUnits | 33583 | 1 | — | 0470-statistics-2.js |
| unitShort | 33585 | 1 | — | 0470-statistics-2.js |
| unitName | 33587 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33589 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33590 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33592 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33594 | 4 | — | 0470-statistics-2.js |
| plainText | 33604 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33606 | 6 | — | 0470-statistics-2.js |
| currencySign | 33613 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33620 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33622 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33625 | 1 | — | 0470-statistics-2.js |
| unitParts | 33627 | 12 | — | 0470-statistics-2.js |
| unitWords | 33640 | 1 | — | 0470-statistics-2.js |
| unitFind | 33642 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33664 | 33 | — | 0470-statistics-2.js |
| openConverter | 33699 | 5 | — | 0470-statistics-2.js |
| convertPane | 33711 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33718 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34179 | 1 | — | 0480-tools-1.js |
| toolMatches | 34180 | 6 | — | 0480-tools-1.js |
| toolTexts | 34191 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34204 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34213 | 4 | — | 0480-tools-1.js |
| toolMoment | 34222 | 1 | — | 0480-tools-1.js |
| toolCopy | 34223 | 1 | — | 0480-tools-1.js |
| toolKeep | 34224 | 1 | — | 0480-tools-1.js |
| toolMemo | 34226 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34227 | 1 | — | 0480-tools-1.js |
| itApi | 34228 | 8 | — | 0480-tools-1.js |
| loadCAD | 34237 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34243 | 4 | — | 0480-tools-1.js |
| cadApi | 34247 | 12 | — | 0480-tools-1.js |
| openCAD | 34259 | 4 | — | 0480-tools-1.js |
| pickCad | 34265 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34290 | 8 | — | 0480-tools-1.js |
| cadArrived | 34298 | 26 | — | 0480-tools-1.js |
| loadAR | 34325 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34328 | 4 | — | 0480-tools-1.js |
| arApi | 34334 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34341 | 3 | — | 0480-tools-1.js |
| loadTech | 34347 | 4 | — | 0480-tools-1.js |
| jsonOf | 34351 | 1 | — | 0480-tools-1.js |
| techApi | 34352 | 23 | — | 0480-tools-1.js |
| openTech | 34375 | 3 | — | 0480-tools-1.js |
| openToolLine | 34379 | 1 | — | 0480-tools-1.js |
| itKindOf | 34384 | 17 | — | 0480-tools-1.js |
| itWork | 34401 | 4 | — | 0480-tools-1.js |
| itPreview | 34406 | 8 | — | 0480-tools-1.js |
| itCommit | 34415 | 13 | — | 0480-tools-1.js |
| updateItBand | 34431 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34447 | 3 | — | 0480-tools-1.js |
| useTool | 34450 | 11 | — | 0480-tools-1.js |
| toolRow | 34461 | 5 | — | 0480-tools-1.js |
| openTools | 34466 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34532 | 2 | — | 0480-tools-1.js |
| PV | 34535 | 23 | — | 0480-tools-1.js |
| PHYS | 34560 | 146 | — | 0480-tools-1.js |
| sigDigits | 34707 | 8 | — | 0480-tools-1.js |
| sigRound | 34719 | 16 | — | 0480-tools-1.js |
| unitShow | 34736 | 1 | — | 0480-tools-1.js |
| supNum | 34737 | 1 | — | 0480-tools-1.js |
| unitDim | 34740 | 8 | — | 0480-tools-1.js |
| closedExpr | 34751 | 1 | — | 0480-tools-1.js |
| physValue | 34752 | 16 | — | 0480-tools-1.js |
| physParse | 34769 | 6 | — | 0480-tools-1.js |
| physAsk | 34788 | 1 | — | 0480-tools-1.js |
| physGate | 34790 | 21 | — | 0480-tools-1.js |
| physSolve | 34811 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34863 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35060 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35061 | 1 | — | 0480-tools-1.js |
| prRng | 35064 | 5 | — | 0480-tools-1.js |
| prGcd | 35069 | 1 | — | 0480-tools-1.js |
| prQ | 35070 | 1 | — | 0480-tools-1.js |
| prQtext | 35071 | 1 | — | 0480-tools-1.js |
| prPoly | 35074 | 9 | — | 0480-tools-1.js |
| prMake | 35084 | 75 | — | 0480-tools-1.js |
| prSteps | 35160 | 1 | — | 0480-tools-1.js |
| prAsk | 35161 | 6 | — | 0480-tools-1.js |
| prAnswer | 35168 | 8 | — | 0480-tools-1.js |
| prParts | 35177 | 7 | — | 0480-tools-1.js |
| prJudge | 35185 | 23 | — | 0480-tools-1.js |
| prHint | 35209 | 11 | — | 0480-tools-1.js |
| prRedo | 35220 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35221 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35222 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35226 | 2 | — | 0480-tools-1.js |
| prIsIT | 35228 | 1 | — | 0480-tools-1.js |
| prSub | 35229 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35230 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35231 | 76 | — | 0480-tools-1.js |
| prAskIT | 35307 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35333 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35345 | 18 | — | 0480-tools-1.js |
| prHintIT | 35364 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35392 | 32 | — | 0480-tools-1.js |
| itGoName | 35540 | 6 | — | 0490-tools-2.js |
| itGo | 35546 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35551 | 23 | — | 0490-tools-2.js |
| openITIndex | 35574 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35588 | 13 | — | 0490-tools-2.js |
| prPrint | 35601 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35611 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35721 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35805 | 1 | — | 0490-tools-2.js |
| cardOf | 35814 | 1 | — | 0490-tools-2.js |
| levelName | 35815 | 1 | — | 0490-tools-2.js |
| openLearn | 35816 | 30 | — | 0490-tools-2.js |
| cardGraph | 35847 | 37 | — | 0490-tools-2.js |
| cardExample | 35888 | 18 | — | 0490-tools-2.js |
| cardSection | 35906 | 1 | — | 0490-tools-2.js |
| symLearned | 35923 | 1 | — | 0490-tools-2.js |
| symDictInto | 35924 | 25 | — | 0490-tools-2.js |
| symExample | 35953 | 7 | — | 0490-tools-2.js |
| symSlider | 35961 | 28 | — | 0490-tools-2.js |
| openSymCard | 35990 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36017 | 33 | — | 0490-tools-2.js |
| openCard | 36051 | 34 | — | 0490-tools-2.js |
| autoArgs | 36086 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36087 | 27 | — | 0490-tools-2.js |
| keyWhere | 36118 | 8 | — | 0490-tools-2.js |
| howShown | 36126 | 1 | — | 0490-tools-2.js |
| howGo | 36127 | 1 | — | 0490-tools-2.js |
| howRow | 36128 | 9 | — | 0490-tools-2.js |
| cardForLine | 36138 | 24 | — | 0490-tools-2.js |
| cardKeys | 36163 | 1 | — | 0490-tools-2.js |
| cardHow | 36168 | 7 | — | 0490-tools-2.js |
| lsE | 36176 | 1 | — | 0490-tools-2.js |
| lsS | 36177 | 1 | — | 0490-tools-2.js |
| ownText | 36179 | 1 | — | 0490-tools-2.js |
| lessonFill | 36190 | 10 | — | 0490-tools-2.js |
| prHow | 36202 | 1 | — | 0490-tools-2.js |
| unitSheet | 36205 | 10 | — | 0490-tools-2.js |
| newestLine | 36218 | 1 | — | 0490-tools-2.js |
| openToolId | 36219 | 1 | — | 0490-tools-2.js |
| open3dTry | 36220 | 7 | — | 0490-tools-2.js |
| needLine | 36227 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36228 | 36 | — | 0490-tools-2.js |
| openAppCard | 36264 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36283 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36288 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36296 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36308 | 8 | — | 0500-lists.js |
| openLists | 36316 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36340 | 2 | — | 0510-result-actions.js |
| copyActs | 36342 | 1 | — | 0510-result-actions.js |
| valueSheet | 36343 | 6 | — | 0510-result-actions.js |
| resultSheet | 36357 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36370 | 7 | — | 0510-result-actions.js |
| keepResult | 36385 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36395 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36571 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36779 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36821 | 1 | — | 0520-settings.js |
| updateChips | 36822 | 12 | — | 0520-settings.js |
| fitBar | 36842 | 6 | — | 0520-settings.js |
| fitEntry | 36867 | 27 | — | 0520-settings.js |
| fieldInSight | 36896 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36906 | 10 | — | 0520-settings.js |
| precisionOther | 36917 | 6 | — | 0520-settings.js |
| cycle | 36923 | 7 | — | 0520-settings.js |
| quickNow | 36934 | 1 | — | 0520-settings.js |
| quickSheet | 36935 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36957 | 6 | — | 0520-settings.js |
| saveSettings | 36968 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36986 | 5 | — | 0530-about.js |
| shareApp | 36992 | 6 | — | 0530-about.js |
| sendFeedback | 37000 | 9 | — | 0530-about.js |
| openAbout | 37009 | 51 | — | 0530-about.js |
| loadLicenses | 37061 | 10 | — | 0530-about.js |
| openLicenses | 37071 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37100 | 1 | — | 0540-pro.js |
| proPrompt | 37106 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37143 | 5 | — | 0540-pro.js |
| openTerms | 37151 | 1 | — | 0540-pro.js |
| cautionLine | 37157 | 4 | — | 0540-pro.js |
| joinSentences | 37162 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37167 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37179 | 1 | — | 0540-pro.js |
| PRO_LINE | 37181 | 24 | — | 0540-pro.js |
| PRO_INFO | 37206 | 32 | — | 0540-pro.js |
| proFeatures | 37242 | 7 | — | 0540-pro.js |
| proIco | 37272 | 6 | — | 0540-pro.js |
| freeFeatures | 37279 | 6 | — | 0540-pro.js |
| openPro | 37285 | 7 | — | 0540-pro.js |
| proStrip | 37296 | 18 | — | 0540-pro.js |
| fillPro | 37314 | 78 | — | 0540-pro.js |
| buyPro | 37392 | 4 | — | 0540-pro.js |
| restorePro | 37396 | 5 | — | 0540-pro.js |
| proChanged | 37402 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37418 | 30 | — | 0550-export.js |
| plainNumber | 37453 | 4 | — | 0550-export.js |
| clearHistImport | 37465 | 4 | histImport | 0550-export.js |
| importHistory | 37469 | 6 | histImport | 0550-export.js |
| csvContext | 37490 | 6 | — | 0550-export.js |
| readContext | 37496 | 13 | — | 0550-export.js |
| mapSnapshot | 37509 | 1 | — | 0550-export.js |
| fitFormOk | 37514 | 1 | — | 0550-export.js |
| histArith | 37515 | 1 | — | 0550-export.js |
| histValueOk | 37516 | 1 | — | 0550-export.js |
| saysExact | 37519 | 1 | — | 0550-export.js |
| keptValueOk | 37520 | 1 | — | 0550-export.js |
| histDec | 37528 | 1 | — | 0550-export.js |
| histKindCell | 37536 | 1 | — | 0550-export.js |
| histValueCell | 37544 | 1 | — | 0550-export.js |
| histSolFits | 37547 | 9 | — | 0550-export.js |
| histValueFits | 37559 | 21 | — | 0550-export.js |
| histToolFromFile | 37584 | 15 | — | 0550-export.js |
| exprForm | 37603 | 1 | — | 0550-export.js |
| histKeyExpr | 37604 | 1 | — | 0550-export.js |
| histFromComma | 37606 | 7 | — | 0550-export.js |
| histFromFile | 37617 | 6 | — | 0550-export.js |
| histExprFromFile | 37626 | 4 | — | 0550-export.js |
| histMinute | 37632 | 1 | — | 0550-export.js |
| histFileSame | 37645 | 23 | — | 0550-export.js |
| histAnswerKey | 37671 | 6 | — | 0550-export.js |
| histSameLine | 37680 | 2 | — | 0550-export.js |
| renumberRead | 37686 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37701 | 6 | — | 0550-export.js |
| parseHistoryFile | 37708 | 94 | — | 0550-export.js |
| histCsvKey | 37827 | 1 | — | 0550-export.js |
| readHistoryFile | 37836 | 85 | histPinned | 0550-export.js |
| historyFileText | 37925 | 1 | — | 0550-export.js |
| exportHistory | 37928 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37952 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37957 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37965 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37975 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37981 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37990 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38008 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38038 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38061 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38073 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38084 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38122 | 7 | — | 0570-back-pause.js |
| resetKeys | 38133 | 5 | — | 0570-back-pause.js |
| resetSheet | 38138 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38163 | 12 | — | 0570-back-pause.js |
| undoReady | 38177 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38181 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38183 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38186 | 7 | — | 0570-back-pause.js |
| resetAll | 38193 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38223 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38232 | 23 | — | 0570-back-pause.js |
| defsOf | 38255 | 1 | — | 0570-back-pause.js |
| namesGone | 38257 | 10 | — | 0570-back-pause.js |
| putBackLater | 38270 | 7 | — | 0570-back-pause.js |
| lostSheet | 38279 | 10 | — | 0570-back-pause.js |
| resetUndo | 38289 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38350 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38359 | 4 | — | 0570-back-pause.js |
| plainObj | 38363 | 1 | — | 0570-back-pause.js |
| keptInner | 38365 | 1 | — | 0570-back-pause.js |
| nameOk | 38367 | 1 | — | 0570-back-pause.js |
| textOk | 38368 | 1 | — | 0570-back-pause.js |
| defVarOk | 38369 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38370 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38373 | 2 | — | 0570-back-pause.js |
| backupValue | 38376 | 57 | — | 0570-back-pause.js |
| backupCheck | 38436 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38485 | 4 | — | 0570-back-pause.js |
| utf8Size | 38510 | 10 | — | 0570-back-pause.js |
| megabytes | 38520 | 1 | — | 0570-back-pause.js |
| groupedInt | 38521 | 1 | — | 0570-back-pause.js |
| backupOver | 38523 | 35 | — | 0570-back-pause.js |
| backupData | 38559 | 24 | — | 0570-back-pause.js |
| backupExport | 38583 | 31 | — | 0570-back-pause.js |
| backupSaved | 38615 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38629 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38647 | 13 | — | 0570-back-pause.js |
| backupArrived | 38661 | 7 | — | 0570-back-pause.js |
| backupSheet | 38669 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38699 | 1 | — | 0570-back-pause.js |
| defineEach | 38701 | 13 | — | 0570-back-pause.js |
| backupApply | 38714 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38765 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38766 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38799 | 3 | — | 0580-boot.js |
| activeSkin | 38802 | 1 | — | 0580-boot.js |
| skinFace | 38804 | 6 | — | 0580-boot.js |
| openSettingAt | 38811 | 8 | — | 0580-boot.js |
| openThemes | 38820 | 5 | — | 0580-boot.js |
| closeSkinTip | 38830 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38831 | 21 | skinTip | 0580-boot.js |
| tellBars | 38855 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38865 | 7 | — | 0580-boot.js |
| addKeyHint | 38873 | 4 | — | 0580-boot.js |
| syncKeyHints | 38877 | 6 | — | 0580-boot.js |
| fitKeyHints | 38885 | 13 | — | 0580-boot.js |
| applyTheme | 38899 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38930 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38955 | 19 | — | 0580-boot.js |
| chooseLanguage | 38977 | 5 | — | 0580-boot.js |
| langAutoLabel | 38983 | 5 | — | 0580-boot.js |
| langAutoNote | 38988 | 1 | — | 0580-boot.js |
| setLanguage | 38989 | 25 | — | 0580-boot.js |
| boot | 39038 | 29 | — | 0580-boot.js |
| startupMark | 39072 | 8 | — | 0580-boot.js |
| startEngine | 39080 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
