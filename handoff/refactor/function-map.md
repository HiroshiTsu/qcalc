# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,904、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24522 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32607 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31618 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25939 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5672 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24266 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33499 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27388 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29421 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14605 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36342 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17968 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26598 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23351 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9613 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20657 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34637 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22344 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21429 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18191 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23143 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12046 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31216 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27760 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18755 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34334 | 146 | tools | 0480-tools-1.js |
| revShells | 17447 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17711 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4995 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15309 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12215 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1849 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2844 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29658 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1671 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11355 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1856 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2349 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27941 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8729 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2811 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28054 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31490 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1853 | 57 | 2 | keepLine, releaseKept |
| histSel | 1831 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1858 | 8 | 2 | liveCell, liveCellOff |
| page | 2140 | 7 | 2 | setPage, settingsChanged |
| sugData | 13357 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1833 | 5 | 2 | memAdd, memOp |
| backupTip | 38531 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1831 | 4 | 2 | closeNews, showNews |
| fromBand | 1859 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5601 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5601 | 3 | 2 | commit, commitWork |
| skinTip | 38596 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1831 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1858 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1929 | 2 | 2 | autoFold, foldKeys |
| refitT | 841 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 922 | 1 | 2 | openSettings, saveSettings |
| livePending | 1857 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5601 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12704 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13357 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37234 | 1 | 2 | clearHistImport, importHistory |
| S | 890 | 81 | 1 | openSettings |
| NF | 954 | 46 | 1 | applyNumFmt |
| commaMode | 954 | 30 | 1 | applyNumFmt |
| engineReady | 3557 | 11 | 1 | startEngine |
| ansNos | 1689 | 10 | 1 | setAnsNos |
| PRO | 1233 | 6 | 1 | proChanged |
| keysFolded | 2393 | 6 | 1 | foldKeys |
| rpnKeys | 2304 | 5 | 1 | buildKeypad |
| dualKeys | 2349 | 5 | 1 | applyDualKeys |
| histTouching | 1872 | 4 | 1 | histTouchEnd |
| digitsSeen | 28843 | 4 | 1 | digitsMark |
| histReveal | 1862 | 3 | 1 | revealHistLine |
| pinch | 1989 | 3 | 1 | bindPinch |
| engineName | 36748 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1857 | 2 | 1 | showPreview |
| progEl | 2521 | 2 | 1 | progBand |
| rpnEl | 2721 | 2 | 1 | rpnPaint |
| previewTimer | 3557 | 2 | 1 | exprChanged |
| busyTimer | 5601 | 2 | 1 | commitWork |
| flashTimer | 5966 | 2 | 1 | flashRecorded |
| iRad | 15715 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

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
| setAnsFromPage | 583 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 819 | 1 | — | 0040-settings.js |
| clampText | 820 | 1 | — | 0040-settings.js |
| textFactor | 821 | 1 | — | 0040-settings.js |
| textScale | 822 | 1 | — | 0040-settings.js |
| histScale | 823 | 1 | — | 0040-settings.js |
| wrapMode | 831 | 1 | — | 0040-settings.js |
| wrapChars | 832 | 1 | — | 0040-settings.js |
| applyWrap | 833 | 5 | — | 0040-settings.js |
| applyTextSize | 842 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 858 | 5 | refitT | 0040-settings.js |
| setTextFactor | 865 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 936 | 4 | — | 0050-number-format.js |
| localeFormat | 943 | 11 | — | 0050-number-format.js |
| groupLike | 961 | 14 | — | 0050-number-format.js |
| applyNumFmt | 976 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1008 | 14 | — | 0050-number-format.js |
| isDigit | 1022 | 1 | — | 0050-number-format.js |
| ungroupDots | 1028 | 5 | — | 0050-number-format.js |
| unApart | 1036 | 1 | — | 0050-number-format.js |
| toInternal | 1037 | 12 | — | 0050-number-format.js |
| basedPoint | 1050 | 1 | — | 0050-number-format.js |
| toDisplay | 1055 | 1 | — | 0050-number-format.js |
| answerDisplay | 1057 | 1 | — | 0050-number-format.js |
| withSigns | 1058 | 7 | — | 0050-number-format.js |
| displayed | 1065 | 8 | — | 0050-number-format.js |
| mathSource | 1090 | 13 | — | 0050-number-format.js |
| commaMath | 1104 | 17 | — | 0050-number-format.js |
| decSign | 1122 | 1 | — | 0050-number-format.js |
| digitSpaces | 1134 | 27 | — | 0050-number-format.js |
| groupedRun | 1164 | 11 | — | 0050-number-format.js |
| barsProblem | 1178 | 5 | — | 0050-number-format.js |
| formatProblem | 1184 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1234 | 8 | — | 0060-pro.js |
| proOffered | 1242 | 1 | — | 0060-pro.js |
| hasPro | 1243 | 1 | — | 0060-pro.js |
| proGate | 1314 | 6 | — | 0060-pro.js |
| maxPrecision | 1320 | 1 | — | 0060-pro.js |
| try3dLeft | 1330 | 4 | — | 0060-pro.js |
| can3d | 1334 | 1 | — | 0060-pro.js |
| may3d | 1336 | 1 | — | 0060-pro.js |
| open3dOk | 1338 | 6 | — | 0060-pro.js |
| startTry3d | 1344 | 6 | — | 0060-pro.js |
| endTry3d | 1351 | 7 | — | 0060-pro.js |
| showTry3d | 1358 | 1 | — | 0060-pro.js |
| trycadLeft | 1363 | 1 | — | 0060-pro.js |
| trycadMark | 1367 | 1 | — | 0060-pro.js |
| trycadWasOn | 1368 | 1 | — | 0060-pro.js |
| cadOk | 1369 | 12 | — | 0060-pro.js |
| endTrycad | 1381 | 6 | — | 0060-pro.js |
| left3d | 1389 | 6 | — | 0060-pro.js |
| reviewApi | 1419 | 4 | — | 0060-pro.js |
| reviewRec | 1423 | 1 | — | 0060-pro.js |
| installTime | 1431 | 6 | — | 0060-pro.js |
| reviewWhy | 1438 | 22 | — | 0060-pro.js |
| reviewMoment | 1461 | 6 | — | 0060-pro.js |
| askReview | 1467 | 6 | — | 0060-pro.js |
| reviewNote | 1473 | 1 | — | 0060-pro.js |
| noteUse | 1479 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1484 | 9 | — | 0060-pro.js |
| reviewDone | 1494 | 7 | — | 0060-pro.js |
| decimalsOnly | 1508 | 1 | — | 0060-pro.js |
| optsFor | 1509 | 5 | — | 0060-pro.js |
| addNotes | 1517 | 4 | — | 0060-pro.js |
| exactBeside | 1524 | 4 | — | 0060-pro.js |
| plainerForms | 1528 | 18 | — | 0060-pro.js |
| engineOpts | 1546 | 7 | — | 0060-pro.js |
| timeLimit | 1576 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1594 | 14 | — | 0070-history.js |
| histLineCheck | 1636 | 16 | — | 0070-history.js |
| validAnsNo | 1652 | 1 | — | 0070-history.js |
| histNoOf | 1670 | 1 | — | 0070-history.js |
| numberLines | 1673 | 6 | histNo | 0070-history.js |
| ansSkip | 1688 | 1 | — | 0070-history.js |
| setAnsNos | 1697 | 4 | ansNos | 0070-history.js |
| ansOf | 1703 | 13 | — | 0070-history.js |
| ansFollowHistory | 1718 | 9 | — | 0070-history.js |
| ansOfNow | 1728 | 7 | — | 0070-history.js |
| keepAsAns | 1737 | 15 | — | 0070-history.js |
| ansAgain | 1752 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1775 | 6 | — | 0070-history.js |
| ansNowAt | 1782 | 6 | — | 0070-history.js |
| toAsk | 1803 | 1 | — | 0070-history.js |
| askUses | 1804 | 16 | — | 0070-history.js |
| saveHistoryNow | 1821 | 1 | — | 0070-history.js |
| trimHistory | 1824 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1883 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1889 | 1 | — | 0080-elements-1.js |
| histUser | 1890 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1891 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1917 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1932 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1943 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1965 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1971 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1990 | 1 | — | 0080-elements-1.js |
| pinchApply | 1993 | 9 | — | 0080-elements-1.js |
| freezeLong | 2006 | 9 | — | 0080-elements-1.js |
| thawLong | 2015 | 1 | — | 0080-elements-1.js |
| bindPinch | 2016 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2126 | 1 | — | 0080-elements-1.js |
| makeKey | 2165 | 46 | — | 0080-elements-1.js |
| bindPress | 2214 | 25 | — | 0080-elements-1.js |
| openVarPop | 2242 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2254 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2260 | 1 | — | 0080-elements-1.js |
| symPage | 2264 | 23 | — | 0080-elements-1.js |
| symFields | 2288 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2305 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2351 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2374 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2375 | 12 | — | 0080-elements-1.js |
| foldKeys | 2394 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2410 | 35 | — | 0080-elements-1.js |
| setPage | 2445 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2458 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2471 | 9 | — | 0080-elements-1.js |
| progOn | 2491 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2492 | 4 | — | 0080-elements-1.js |
| progType | 2497 | 7 | — | 0080-elements-1.js |
| progInt | 2505 | 5 | — | 0080-elements-1.js |
| progParts | 2510 | 11 | — | 0080-elements-1.js |
| progBand | 2522 | 10 | progEl | 0080-elements-1.js |
| progSave | 2532 | 1 | — | 0080-elements-1.js |
| rpnClean | 2548 | 10 | — | 0080-elements-1.js |
| rpnItem | 2559 | 8 | — | 0080-elements-1.js |
| rpnLine | 2568 | 1 | — | 0080-elements-1.js |
| rpnFill | 2570 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2577 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2584 | 1 | — | 0080-elements-1.js |
| rpnSave | 2586 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2587 | 1 | — | 0080-elements-1.js |
| rpnKey | 2591 | 7 | — | 0080-elements-1.js |
| rpnArg | 2601 | 14 | — | 0080-elements-1.js |
| rpnWork | 2618 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2628 | 1 | — | 0080-elements-1.js |
| rpnTake | 2629 | 16 | — | 0080-elements-1.js |
| rpnOp | 2645 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2670 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2681 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2692 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2698 | 7 | — | 0080-elements-1.js |
| rpnShown | 2709 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2722 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2751 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2754 | 6 | — | 0080-elements-1.js |
| progRefresh | 2761 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2766 | 37 | — | 0080-elements-1.js |
| offerUndo | 2812 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2817 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2835 | 6 | — | 0080-elements-1.js |
| nfOpts | 2845 | 1 | — | 0080-elements-1.js |
| tgt | 2849 | 1 | — | 0080-elements-1.js |
| boxed | 2849 | 1 | — | 0080-elements-1.js |
| targetChanged | 2852 | 1 | — | 0080-elements-1.js |
| boxSelected | 2854 | 1 | — | 0080-elements-1.js |
| insert | 2857 | 34 | — | 0080-elements-1.js |
| naturalKey | 2896 | 17 | — | 0080-elements-1.js |
| naturalMove | 2915 | 11 | — | 0080-elements-1.js |
| mlOn | 2934 | 1 | — | 0080-elements-1.js |
| mlSetup | 2945 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2976 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2978 | 1 | — | 0080-elements-1.js |
| mlFromField | 2982 | 22 | — | 0080-elements-1.js |
| mlPlain | 3004 | 5 | — | 0080-elements-1.js |
| mlChanged | 3011 | 9 | — | 0080-elements-1.js |
| mlText | 3020 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3021 | 2 | — | 0080-elements-1.js |
| mlWords | 3024 | 5 | — | 0080-elements-1.js |
| mlInsert | 3030 | 14 | — | 0080-elements-1.js |
| mlAction | 3045 | 8 | — | 0080-elements-1.js |
| action | 3053 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3143 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3262 | 14 | — | 0080-elements-1.js |
| autosize | 3276 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3298 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3305 | 15 | — | 0080-elements-1.js |
| revealX | 3320 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3343 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3378 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3379 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3415 | 1 | — | 0086-key-modes.js |
| kmParen | 3417 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3423 | 5 | — | 0086-key-modes.js |
| kmBuild | 3428 | 12 | — | 0086-key-modes.js |
| kmTitle | 3440 | 1 | — | 0086-key-modes.js |
| kmChoose | 3441 | 5 | — | 0086-key-modes.js |
| kmSet | 3446 | 4 | — | 0086-key-modes.js |
| kmSync | 3451 | 22 | — | 0086-key-modes.js |
| kmLeave | 3474 | 1 | — | 0086-key-modes.js |
| focusExpr | 3475 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3489 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3508 | 9 | — | 0090-elements-2.js |
| givenExpr | 3524 | 23 | — | 0090-elements-2.js |
| normalizeField | 3547 | 7 | — | 0090-elements-2.js |
| noteField | 3564 | 9 | — | 0090-elements-2.js |
| stepField | 3573 | 13 | — | 0090-elements-2.js |
| syncTyping | 3588 | 1 | — | 0090-elements-2.js |
| exprChanged | 3589 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3610 | 1 | — | 0090-elements-2.js |
| asRead | 3611 | 1 | — | 0090-elements-2.js |
| treeProblem | 3613 | 23 | — | 0090-elements-2.js |
| isOpen | 3637 | 1 | — | 0090-elements-2.js |
| updateMathView | 3641 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3674 | 9 | — | 0090-elements-2.js |
| mathMarks | 3686 | 9 | — | 0090-elements-2.js |
| naturalSource | 3699 | 8 | — | 0090-elements-2.js |
| revealAt | 3707 | 10 | — | 0090-elements-2.js |
| revealIn | 3718 | 5 | — | 0090-elements-2.js |
| inputNotes | 3768 | 72 | — | 0090-elements-2.js |
| withNotes | 3842 | 10 | — | 0090-elements-2.js |
| previewFor | 3854 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3879 | 9 | — | 0090-elements-2.js |
| previewRefs | 3891 | 9 | — | 0090-elements-2.js |
| runPreview | 3900 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3938 | 17 | — | 0090-elements-2.js |
| resultOf | 3957 | 1 | — | 0090-elements-2.js |
| shownText | 3958 | 6 | — | 0090-elements-2.js |
| displayResult | 3964 | 7 | — | 0090-elements-2.js |
| copyResultText | 3973 | 5 | — | 0090-elements-2.js |
| latexOf | 3981 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4015 | 20 | — | 0090-elements-2.js |
| ungroupText | 4037 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4043 | 4 | — | 0090-elements-2.js |
| resultText | 4047 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4058 | 40 | — | 0090-elements-2.js |
| supText | 4111 | 1 | — | 0090-elements-2.js |
| topApprox | 4113 | 13 | — | 0090-elements-2.js |
| answerWords | 4129 | 6 | — | 0090-elements-2.js |
| resultLines | 4136 | 7 | — | 0090-elements-2.js |
| hasUnits | 4144 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4150 | 7 | — | 0090-elements-2.js |
| numberNodes | 4160 | 41 | — | 0090-elements-2.js |
| plainInto | 4202 | 14 | — | 0090-elements-2.js |
| groupText | 4222 | 14 | — | 0090-elements-2.js |
| mathWords | 4240 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4304 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4335 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4372 | 7 | — | 0090-elements-2.js |
| showResult | 4379 | 20 | — | 0090-elements-2.js |
| showReply | 4399 | 1 | — | 0090-elements-2.js |
| fitLines | 4402 | 33 | — | 0090-elements-2.js |
| isMathWord | 4438 | 1 | — | 0090-elements-2.js |
| mathResult | 4441 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4652 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4653 | 6 | — | 0090-elements-2.js |
| argName | 4739 | 8 | — | 0090-elements-2.js |
| argNames | 4747 | 1 | — | 0090-elements-2.js |
| kindText | 4748 | 7 | — | 0090-elements-2.js |
| localMessage | 4757 | 16 | — | 0090-elements-2.js |
| sayable | 4781 | 1 | — | 0090-elements-2.js |
| POLE | 4782 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4783 | 1 | — | 0090-elements-2.js |
| typedCall | 4785 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4789 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4800 | 1 | — | 0100-giac-1.js |
| casKind | 4804 | 4 | — | 0100-giac-1.js |
| lateReply | 4808 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4810 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4823 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4824 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4834 | 7 | — | 0100-giac-1.js |
| casHint | 4842 | 13 | — | 0100-giac-1.js |
| casLoad | 4858 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4862 | 9 | — | 0100-giac-1.js |
| casFailText | 4873 | 1 | — | 0100-giac-1.js |
| casPlain | 4880 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4881 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4886 | 6 | — | 0100-giac-1.js |
| casChecks | 4895 | 1 | — | 0100-giac-1.js |
| casSame | 4896 | 1 | — | 0100-giac-1.js |
| casClose | 4896 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4897 | 1 | — | 0100-giac-1.js |
| casCheck | 4897 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4904 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4934 | 21 | — | 0100-giac-1.js |
| casAngled | 4960 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4966 | 16 | — | 0100-giac-1.js |
| casSigned | 4985 | 9 | — | 0100-giac-1.js |
| casTry | 4995 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5143 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5166 | 64 | — | 0100-giac-1.js |
| whyNone | 5231 | 6 | — | 0100-giac-1.js |
| topArgs | 5238 | 10 | — | 0100-giac-1.js |
| orderNote | 5250 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5253 | 1 | — | 0100-giac-1.js |
| engineForm | 5254 | 1 | — | 0100-giac-1.js |
| exactAgain | 5265 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5276 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5314 | 15 | — | 0100-giac-1.js |
| quantityName | 5329 | 1 | — | 0100-giac-1.js |
| dimText | 5331 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5343 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5353 | 11 | — | 0100-giac-1.js |
| targetOf | 5364 | 17 | — | 0100-giac-1.js |
| dimSum | 5382 | 1 | — | 0100-giac-1.js |
| powersOf | 5383 | 1 | — | 0100-giac-1.js |
| sourceOf | 5385 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5404 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5405 | 1 | — | 0100-giac-1.js |
| otherKind | 5406 | 1 | — | 0100-giac-1.js |
| nearKind | 5409 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5454 | 25 | — | 0100-giac-1.js |
| showPreview | 5487 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5499 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5500 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5501 | 36 | — | 0100-giac-1.js |
| inchHint | 5540 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5554 | 1 | — | 0100-giac-1.js |
| symbolNote | 5557 | 21 | — | 0100-giac-1.js |
| inNote | 5579 | 4 | — | 0100-giac-1.js |
| inchNote | 5583 | 10 | — | 0100-giac-1.js |
| cutMessage | 5594 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5616 | 1 | — | 0100-giac-1.js |
| fieldStep | 5617 | 1 | — | 0100-giac-1.js |
| later | 5618 | 1 | — | 0100-giac-1.js |
| waits | 5619 | 1 | — | 0100-giac-1.js |
| commit | 5640 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5659 | 7 | — | 0100-giac-1.js |
| exactCame | 5669 | 3 | — | 0100-giac-1.js |
| commitWork | 5672 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5958 | 1 | — | 0100-giac-1.js |
| keptStale | 5959 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5963 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5967 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5977 | 12 | — | 0100-giac-1.js |
| keepLine | 5989 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6030 | 20 | — | 0100-giac-1.js |
| releaseKept | 6052 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6084 | 1 | — | 0100-giac-1.js |
| keptCut | 6091 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6142 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6167 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6198 | 16 | — | 0100-giac-1.js |
| definitionMade | 6214 | 27 | — | 0100-giac-1.js |
| setInput | 6241 | 12 | — | 0100-giac-1.js |
| hasAns | 6259 | 1 | — | 0110-giac-2.js |
| ansResolved | 6260 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6281 | 7 | — | 0110-giac-2.js |
| announce | 6313 | 7 | — | 0110-giac-2.js |
| formBoxes | 6346 | 1 | — | 0110-giac-2.js |
| cfRow | 6348 | 1 | — | 0110-giac-2.js |
| cfCol | 6349 | 1 | — | 0110-giac-2.js |
| cfOp | 6350 | 1 | — | 0110-giac-2.js |
| cfBig | 6351 | 1 | — | 0110-giac-2.js |
| cfT | 6352 | 1 | — | 0110-giac-2.js |
| cfLbl | 6353 | 1 | — | 0110-giac-2.js |
| textWidth | 6453 | 1 | — | 0110-giac-2.js |
| cfTeX | 6455 | 1 | — | 0110-giac-2.js |
| renderTeX | 6456 | 4 | — | 0110-giac-2.js |
| scanBox | 6464 | 11 | — | 0110-giac-2.js |
| boxText | 6476 | 5 | — | 0110-giac-2.js |
| asUnknown | 6484 | 5 | — | 0110-giac-2.js |
| formUnknown | 6492 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6494 | 9 | — | 0110-giac-2.js |
| formVar | 6504 | 5 | — | 0110-giac-2.js |
| formValue | 6509 | 10 | — | 0110-giac-2.js |
| eqNames | 6520 | 4 | — | 0110-giac-2.js |
| countEq | 6524 | 1 | — | 0110-giac-2.js |
| formProblems | 6526 | 36 | — | 0110-giac-2.js |
| formMissing | 6563 | 9 | — | 0110-giac-2.js |
| openForm | 6573 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6696 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6758 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6782 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6832 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6836 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6871 | 7 | — | 0110-giac-2.js |
| showCellPos | 6878 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6883 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6912 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6922 | 1 | — | 0110-giac-2.js |
| buildEquations | 6923 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6957 | 2 | — | 0110-giac-2.js |
| removeEquation | 6959 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6970 | 6 | — | 0110-giac-2.js |
| eqSide | 6977 | 5 | — | 0110-giac-2.js |
| solveExpr | 6982 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6996 | 4 | — | 0110-giac-2.js |
| closeForm | 7000 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7012 | 4 | — | 0110-giac-2.js |
| focusBox | 7019 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7028 | 11 | — | 0110-giac-2.js |
| formEnter | 7042 | 17 | — | 0110-giac-2.js |
| formChanged | 7059 | 68 | — | 0110-giac-2.js |
| revealResult | 7131 | 14 | — | 0110-giac-2.js |
| formInsert | 7146 | 17 | — | 0110-giac-2.js |
| formCalculate | 7163 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7196 | 8 | — | 0110-giac-2.js |
| formRestore | 7204 | 8 | — | 0110-giac-2.js |
| formRemember | 7213 | 19 | — | 0110-giac-2.js |
| keepDraft | 7235 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7240 | 5 | — | 0110-giac-2.js |
| formStep | 7246 | 14 | — | 0110-giac-2.js |
| formClear | 7260 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7271 | 23 | — | 0110-giac-2.js |
| matrixCells | 7295 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7305 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7318 | 8 | — | 0110-giac-2.js |
| tableIn | 7335 | 18 | — | 0110-giac-2.js |
| splitRow | 7353 | 1 | — | 0110-giac-2.js |
| pasteValue | 7360 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7368 | 10 | — | 0110-giac-2.js |
| pastedValues | 7379 | 7 | — | 0110-giac-2.js |
| pastedCells | 7387 | 8 | — | 0110-giac-2.js |
| pasteText | 7397 | 6 | — | 0110-giac-2.js |
| clipApi | 7406 | 1 | — | 0110-giac-2.js |
| clipShow | 7409 | 4 | — | 0110-giac-2.js |
| clipLook | 7413 | 8 | — | 0110-giac-2.js |
| clipPaste | 7421 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7434 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7503 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7512 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7541 | 27 | — | 0110-giac-2.js |
| parseBlock | 7569 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7583 | 21 | — | 0110-giac-2.js |
| formPaste | 7604 | 28 | — | 0110-giac-2.js |
| splitTop | 7634 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7645 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7688 | 9 | — | 0110-giac-2.js |
| hasX | 7703 | 1 | — | 0110-giac-2.js |
| r6 | 7704 | 1 | — | 0110-giac-2.js |
| eqVars | 7705 | 4 | — | 0110-giac-2.js |
| formGraphable | 7709 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7729 | 12 | — | 0110-giac-2.js |
| around | 7741 | 1 | — | 0110-giac-2.js |
| pairText | 7742 | 1 | — | 0110-giac-2.js |
| formGraph | 7743 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7827 | 11 | — | 0120-giac-3.js |
| plotSystem | 7839 | 15 | — | 0120-giac-3.js |
| matrixRows | 7865 | 15 | — | 0120-giac-3.js |
| graphRoute | 7880 | 39 | — | 0120-giac-3.js |
| graphOf | 7919 | 23 | — | 0120-giac-3.js |
| graphLabel | 7943 | 2 | — | 0120-giac-3.js |
| plottable | 7950 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7959 | 1 | — | 0120-giac-3.js |
| beforeClose | 7961 | 4 | — | 0120-giac-3.js |
| selectBox | 7967 | 17 | — | 0120-giac-3.js |
| firstPart | 7986 | 1 | — | 0120-giac-3.js |
| referenceParts | 8000 | 1 | — | 0120-giac-3.js |
| referenceText | 8001 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8002 | 1 | — | 0120-giac-3.js |
| lineRefs | 8004 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8005 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8032 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8054 | 1 | — | 0120-giac-3.js |
| refsPut | 8056 | 22 | — | 0120-giac-3.js |
| putAns | 8084 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8095 | 1 | — | 0120-giac-3.js |
| isOwnName | 8106 | 1 | — | 0120-giac-3.js |
| ansApart | 8107 | 1 | — | 0120-giac-3.js |
| ansFixed | 8108 | 12 | — | 0120-giac-3.js |
| ansNot | 8120 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8134 | 1 | — | 0120-giac-3.js |
| hasConstant | 8167 | 4 | — | 0120-giac-3.js |
| rowValue | 8172 | 9 | — | 0120-giac-3.js |
| insertText | 8185 | 1 | — | 0120-giac-3.js |
| wrapValue | 8186 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8189 | 7 | — | 0120-giac-3.js |
| roundHowText | 8197 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8203 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8209 | 1 | — | 0120-giac-3.js |
| sureZeros | 8214 | 5 | — | 0120-giac-3.js |
| farFrom | 8220 | 8 | — | 0120-giac-3.js |
| halfUlp | 8229 | 1 | — | 0120-giac-3.js |
| keptValue | 8237 | 10 | — | 0120-giac-3.js |
| applyUnc | 8249 | 1 | — | 0120-giac-3.js |
| settlePM | 8254 | 1 | — | 0120-giac-3.js |
| settleUnc | 8259 | 23 | — | 0120-giac-3.js |
| pmRight | 8299 | 1 | — | 0120-giac-3.js |
| lossKind | 8300 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8315 | 1 | — | 0120-giac-3.js |
| lossFound | 8319 | 18 | — | 0120-giac-3.js |
| settleLoss | 8339 | 35 | — | 0120-giac-3.js |
| lossPreview | 8376 | 6 | — | 0120-giac-3.js |
| decParts | 8384 | 1 | — | 0120-giac-3.js |
| sigDigits | 8386 | 1 | — | 0120-giac-3.js |
| roundSig | 8388 | 1 | — | 0120-giac-3.js |
| decAgree | 8390 | 1 | — | 0120-giac-3.js |
| curPrecision | 8392 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8396 | 1 | — | 0120-giac-3.js |
| ansBack | 8412 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8430 | 1 | — | 0120-giac-3.js |
| bigGet | 8436 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8439 | 1 | — | 0120-giac-3.js |
| bigTried | 8440 | 1 | — | 0120-giac-3.js |
| hpGet | 8441 | 1 | — | 0120-giac-3.js |
| selUnc | 8445 | 5 | — | 0120-giac-3.js |
| lineUsable | 8451 | 1 | — | 0120-giac-3.js |
| refApprox | 8453 | 7 | — | 0120-giac-3.js |
| refineRefs | 8464 | 36 | — | 0120-giac-3.js |
| askExact | 8510 | 8 | — | 0120-giac-3.js |
| askValue | 8518 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8528 | 23 | — | 0120-giac-3.js |
| knowSure | 8553 | 26 | — | 0120-giac-3.js |
| sureRefs | 8580 | 6 | — | 0120-giac-3.js |
| lineAgain | 8591 | 1 | — | 0120-giac-3.js |
| ungrouped | 8592 | 1 | — | 0120-giac-3.js |
| bigExact | 8593 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8634 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8646 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8652 | 4 | — | 0120-giac-3.js |
| insertResult | 8657 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8696 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8705 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8707 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8713 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8714 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8722 | 1 | — | 0120-giac-3.js |
| renderHistory | 8730 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8769 | 4 | — | 0120-giac-3.js |
| drawOlder | 8773 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8788 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8792 | 12 | — | 0120-giac-3.js |
| historyItem | 8805 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8868 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8894 | 16 | — | 0120-giac-3.js |
| oneItems | 8917 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8918 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8919 | 11 | — | 0120-giac-3.js |
| oneLines | 8930 | 14 | — | 0120-giac-3.js |
| edgeFade | 8946 | 6 | — | 0120-giac-3.js |
| fadeSel | 8956 | 1 | — | 0120-giac-3.js |
| fadesIn | 8957 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8970 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8982 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9013 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9065 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9066 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9074 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9109 | 1 | — | 0120-giac-3.js |
| historyMenu | 9110 | 93 | — | 0120-giac-3.js |
| functionOfX | 9206 | 8 | — | 0120-giac-3.js |
| outerParens | 9215 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9234 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9293 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9303 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9313 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9326 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9331 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9343 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9345 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9358 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9361 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9381 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9387 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9388 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9395 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9425 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9426 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9430 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9448 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9566 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9613 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9804 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9866 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9901 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9922 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11036 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11050 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11053 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11059 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11060 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11077 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11081 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11082 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11094 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11104 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11166 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11206 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11339 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11381 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11388 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11389 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11401 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11402 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11403 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11404 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11410 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11436 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11450 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11457 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11473 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11541 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11583 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11592 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11601 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11610 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11620 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11636 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11644 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11650 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11666 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11671 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11683 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11684 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11686 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11689 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11695 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11708 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11709 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11711 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11718 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11736 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11747 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11752 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11766 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11782 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11789 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11797 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11798 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11847 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11849 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11896 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11914 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11922 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11943 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11944 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11957 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11973 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12007 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12021 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12028 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12029 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12041 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12046 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12207 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12217 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12235 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12244 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12265 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12271 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12292 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12298 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12308 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12323 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12355 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12360 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12399 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12429 | 4 | — | 0150-a-line-of-the.js |
| layers | 12433 | 17 | — | 0150-a-line-of-the.js |
| panel | 12452 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12497 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12572 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12580 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12597 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12648 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12678 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12705 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12710 | 14 | — | 0160-examples.js |
| runStarter | 12724 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12734 | 1 | — | 0160-examples.js |
| useExample | 12876 | 4 | — | 0160-examples.js |
| openExamples | 12880 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12916 | 8 | — | 0170-catalogs.js |
| readCatalog | 12924 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12978 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12986 | 7 | — | 0170-catalogs.js |
| catName | 13034 | 1 | — | 0170-catalogs.js |
| openCatalog | 13196 | 68 | — | 0170-catalogs.js |
| localName | 13269 | 8 | — | 0170-catalogs.js |
| catalogRow | 13277 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13317 | 6 | — | 0170-catalogs.js |
| argSep | 13325 | 1 | — | 0170-catalogs.js |
| syntaxText | 13326 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13337 | 4 | — | 0170-catalogs.js |
| useItem | 13341 | 5 | — | 0170-catalogs.js |
| unitText | 13384 | 5 | — | 0170-catalogs.js |
| loadSugData | 13389 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13396 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13424 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13440 | 15 | — | 0170-catalogs.js |
| unitsIn | 13457 | 14 | — | 0170-catalogs.js |
| unitNote | 13471 | 1 | — | 0170-catalogs.js |
| conversionChips | 13499 | 13 | — | 0170-catalogs.js |
| nameChips | 13514 | 40 | — | 0170-catalogs.js |
| unitCategory | 13555 | 4 | — | 0170-catalogs.js |
| showSuggest | 13559 | 11 | — | 0170-catalogs.js |
| applySuggest | 13571 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13598 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13640 | 62 | — | 0170-catalogs.js |
| argContext | 13708 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13726 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13763 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13795 | 1 | — | 0180-plot.js |
| topParts | 13797 | 12 | — | 0180-plot.js |
| topEquals | 13810 | 9 | — | 0180-plot.js |
| polarText | 13820 | 1 | — | 0180-plot.js |
| lineItems | 13822 | 28 | — | 0180-plot.js |
| equal2dKey | 13854 | 1 | — | 0180-plot.js |
| equal2dFor | 13855 | 9 | — | 0180-plot.js |
| plotItems | 13864 | 7 | — | 0180-plot.js |
| itemDefines | 13874 | 1 | — | 0180-plot.js |
| boxKind | 13889 | 1 | — | 0180-plot.js |
| tRange | 13891 | 1 | — | 0180-plot.js |
| sampleCurve | 13893 | 28 | — | 0180-plot.js |
| marchCells | 13923 | 48 | — | 0180-plot.js |
| gridAxis | 13971 | 1 | — | 0180-plot.js |
| computeImplicit | 13973 | 50 | — | 0180-plot.js |
| implicitWindow | 14024 | 8 | — | 0180-plot.js |
| shownExpr | 14035 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14047 | 1 | — | 0190-sliders.js |
| fkLetters | 14050 | 4 | — | 0190-sliders.js |
| sliderLetters | 14054 | 10 | — | 0190-sliders.js |
| withSliders | 14065 | 4 | — | 0190-sliders.js |
| sliderOf | 14072 | 9 | — | 0190-sliders.js |
| sliderSet | 14081 | 5 | — | 0190-sliders.js |
| sliderValues | 14086 | 5 | — | 0190-sliders.js |
| sliderShown | 14091 | 1 | — | 0190-sliders.js |
| sliderBox | 14094 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14222 | 22 | — | 0190-sliders.js |
| sliderGif | 14246 | 39 | — | 0190-sliders.js |
| frameWithBand | 14286 | 12 | — | 0190-sliders.js |
| closedCurve | 14300 | 6 | — | 0190-sliders.js |
| selfCrossings | 14312 | 35 | — | 0190-sliders.js |
| crossesItself | 14347 | 40 | — | 0190-sliders.js |
| polarCover | 14396 | 42 | — | 0190-sliders.js |
| overlapShare | 14438 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14478 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14509 | 1 | — | 0190-sliders.js |
| curveValue | 14510 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14531 | 23 | — | 0190-sliders.js |
| computeCurves | 14554 | 12 | — | 0190-sliders.js |
| curvesBox | 14567 | 8 | — | 0190-sliders.js |
| drawCurves | 14575 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14595 | 10 | — | 0190-sliders.js |
| openPlot | 14605 | 213 | — | 0190-sliders.js |
| openPlotWith | 14826 | 30 | — | 0190-sliders.js |
| askEngine | 14861 | 4 | — | 0190-sliders.js |
| askNumber | 14870 | 4 | — | 0190-sliders.js |
| askText | 14876 | 1 | — | 0190-sliders.js |
| withoutC | 14880 | 8 | — | 0190-sliders.js |
| applyPending | 14889 | 45 | — | 0190-sliders.js |
| compute | 14934 | 98 | — | 0190-sliders.js |
| autoView | 15032 | 50 | — | 0190-sliders.js |
| ctlRoom | 15083 | 4 | — | 0190-sliders.js |
| withoutRoom | 15088 | 5 | — | 0190-sliders.js |
| gifRoom | 15094 | 5 | — | 0190-sliders.js |
| niceStep | 15099 | 6 | — | 0190-sliders.js |
| fmt | 15106 | 7 | — | 0190-sliders.js |
| gridValues | 15115 | 8 | — | 0190-sliders.js |
| viewOk | 15124 | 4 | — | 0190-sliders.js |
| draw | 15128 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15239 | 27 | — | 0190-sliders.js |
| shortValue | 15268 | 10 | — | 0190-sliders.js |
| zoom | 15278 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15309 | 134 | — | 0190-sliders.js |
| showPoint | 15443 | 22 | — | 0190-sliders.js |
| setItems | 15466 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15498 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15546 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15547 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15552 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15568 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15572 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15573 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15588 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15617 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15627 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15652 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15721 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15725 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15736 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15747 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15757 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15783 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15801 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15825 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15837 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15849 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15851 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15859 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15879 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15902 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15910 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15912 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15926 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15952 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15954 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15960 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15985 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16005 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16028 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16034 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16041 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16063 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16094 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16100 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16110 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16142 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16162 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16164 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16174 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16192 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16200 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16207 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16224 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16236 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16249 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16251 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16256 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16262 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16263 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16265 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16266 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16273 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16283 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16291 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16343 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16348 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16356 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16371 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16403 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16472 | 65 | — | 0230-area.js |
| syncAreaBox | 16538 | 8 | — | 0230-area.js |
| setAreaOpen | 16548 | 11 | — | 0230-area.js |
| revToggled | 16561 | 11 | — | 0230-area.js |
| revFailed | 16580 | 6 | — | 0230-area.js |
| revLit | 16586 | 1 | — | 0230-area.js |
| revTo3d | 16587 | 25 | — | 0230-area.js |
| revHint | 16614 | 13 | — | 0230-area.js |
| revReady | 16629 | 7 | — | 0230-area.js |
| buildShapes | 16640 | 27 | — | 0230-area.js |
| buildShapes2d | 16667 | 1 | — | 0230-area.js |
| drawShape2d | 16670 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16682 | 23 | — | 0230-area.js |
| areaG | 16705 | 1 | — | 0230-area.js |
| areaTyped | 16709 | 1 | — | 0230-area.js |
| areaPairChanged | 16710 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16782 | 16 | — | 0230-area.js |
| findCrossings | 16802 | 44 | — | 0230-area.js |
| crossingsOver | 16849 | 12 | — | 0230-area.js |
| niceNumber | 16863 | 14 | — | 0230-area.js |
| short | 16877 | 1 | — | 0230-area.js |
| splitRoots | 16879 | 8 | — | 0230-area.js |
| computeArea | 16890 | 12 | — | 0230-area.js |
| areaNotDrawn | 16903 | 10 | — | 0230-area.js |
| areaKey | 16914 | 4 | — | 0230-area.js |
| showAreaMode | 16918 | 7 | — | 0230-area.js |
| setAreaMode | 16925 | 11 | — | 0230-area.js |
| revealArea | 16937 | 9 | — | 0230-area.js |
| computeAreaOnly | 16947 | 95 | — | 0230-area.js |
| seriesY | 17044 | 11 | — | 0230-area.js |
| drawArea | 17055 | 88 | — | 0230-area.js |
| fmtK | 17144 | 5 | — | 0230-area.js |
| revState | 17150 | 4 | — | 0230-area.js |
| revUndoable | 17154 | 12 | — | 0230-area.js |
| revRestore | 17166 | 7 | — | 0230-area.js |
| revOpen | 17174 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17193 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17194 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17196 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17201 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17213 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17216 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17229 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17244 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17293 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17300 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17307 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17318 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17341 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17362 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17376 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17386 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17390 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17445 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17447 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17593 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17620 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17711 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17857 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17889 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17902 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17918 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17919 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17921 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17933 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17946 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17953 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17957 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17968 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18174 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18191 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18357 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18375 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18378 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18402 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18422 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18429 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18454 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18467 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18533 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18646 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18681 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18694 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18724 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18746 | 1 | — | 0260-volume.js |
| shapeTo3d | 18748 | 7 | — | 0260-volume.js |
| buildVolume3d | 18755 | 146 | — | 0260-volume.js |
| volumeAuto | 18903 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18915 | 7 | — | 0260-volume.js |
| drawSphere | 18924 | 26 | — | 0260-volume.js |
| clearVolume | 18951 | 8 | — | 0260-volume.js |
| setVolumeShade | 18961 | 15 | — | 0260-volume.js |
| solidNow | 18984 | 7 | — | 0260-volume.js |
| showSolidValues | 18991 | 17 | — | 0260-volume.js |
| solidRefresh | 19009 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19014 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19021 | 30 | — | 0260-volume.js |
| volumeSetup | 19052 | 10 | — | 0260-volume.js |
| realRegion | 19072 | 10 | — | 0260-volume.js |
| findRealRegion | 19082 | 58 | — | 0260-volume.js |
| signChanges | 19141 | 9 | — | 0260-volume.js |
| polar | 19150 | 1 | — | 0260-volume.js |
| regionExpr | 19153 | 6 | — | 0260-volume.js |
| regionNumeric | 19161 | 10 | — | 0260-volume.js |
| regionDigits | 19172 | 1 | — | 0260-volume.js |
| regionExact | 19178 | 1 | — | 0260-volume.js |
| regionIntegral | 19181 | 8 | — | 0260-volume.js |
| aboutValue | 19190 | 1 | — | 0260-volume.js |
| computeVolume | 19193 | 32 | — | 0260-volume.js |
| encOffer | 19228 | 9 | — | 0260-volume.js |
| computeSurface | 19239 | 71 | — | 0260-volume.js |
| encD | 19333 | 1 | — | 0260-volume.js |
| encGrid | 19335 | 5 | — | 0260-volume.js |
| encParts | 19341 | 22 | — | 0260-volume.js |
| encEdge | 19365 | 14 | — | 0260-volume.js |
| nearSimples | 19380 | 12 | — | 0260-volume.js |
| nearSimple | 19392 | 1 | — | 0260-volume.js |
| shiftSq | 19394 | 1 | — | 0260-volume.js |
| encValues | 19396 | 1 | — | 0260-volume.js |
| encRound | 19398 | 39 | — | 0260-volume.js |
| encRect | 19439 | 33 | — | 0260-volume.js |
| encSum | 19474 | 28 | — | 0260-volume.js |
| encNumeric | 19504 | 6 | — | 0260-volume.js |
| encText | 19511 | 12 | — | 0260-volume.js |
| encExpr | 19525 | 13 | — | 0260-volume.js |
| encIntegral | 19540 | 20 | — | 0260-volume.js |
| encRegion | 19563 | 34 | — | 0260-volume.js |
| computeEnclosed | 19598 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19688 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19689 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19702 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19714 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19735 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19737 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19837 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19910 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19927 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19927 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19929 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19937 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19952 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19960 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19966 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20001 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20011 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20023 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20107 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20113 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20122 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20201 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20203 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20212 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20237 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20268 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20334 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20354 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20367 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20378 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20379 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20385 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20443 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20445 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20446 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20447 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20448 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20485 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20500 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20506 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20530 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20539 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20574 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20581 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20584 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20591 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20609 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20616 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20644 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20651 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20656 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20657 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20847 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20860 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20910 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20918 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20934 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20968 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20986 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20987 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20994 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21000 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21012 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21017 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21032 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21051 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21072 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21122 | 10 | — | 0290-3d-plot-1.js |
| labText | 21133 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21136 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21137 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21148 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21163 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21168 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21187 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21202 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21231 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21233 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21235 | 1 | — | 0290-3d-plot-1.js |
| digits | 21237 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21247 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21251 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21258 | 29 | — | 0290-3d-plot-1.js |
| digText | 21288 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21297 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21299 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21301 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21305 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21317 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21397 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21406 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21422 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21429 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21602 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21629 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21658 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21679 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21691 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21704 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21717 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21775 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21778 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21807 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21885 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21916 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21957 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22002 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22009 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22015 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22024 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22029 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22035 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22036 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22037 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22041 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22042 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22043 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22051 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22103 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22127 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22184 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22214 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22247 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22271 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22278 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22337 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22344 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22555 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22574 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22617 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22620 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22621 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22623 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22627 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22633 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22748 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22797 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22817 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22952 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22965 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23022 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23143 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23308 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23351 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23552 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23573 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23575 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23586 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23605 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23636 | 1 | — | 0310-3d-plot-3.js |
| pp | 23638 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23641 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23648 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23658 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23665 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23703 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23743 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23751 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23758 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23788 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23790 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23797 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23814 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23828 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23903 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24018 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24088 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24117 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24170 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24195 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24254 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24266 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24518 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24522 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25309 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25322 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25343 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25374 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25594 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25595 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25597 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25607 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25609 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25613 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25619 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25630 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25631 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25644 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25677 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25691 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25711 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25734 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25758 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25778 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25795 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25800 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25806 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25821 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25864 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25875 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25899 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25912 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25939 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26482 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26488 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26490 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26509 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26567 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26571 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26577 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26585 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26598 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26803 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26865 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26868 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26871 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26872 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26873 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26899 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26906 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26918 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26927 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26947 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26970 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26976 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26980 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26999 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27037 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27081 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27115 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27117 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27118 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27124 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27126 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27138 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27151 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27163 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27174 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27193 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27206 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27228 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27235 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27247 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27252 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27297 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27325 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27340 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27388 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27611 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27636 | 14 | — | 0380-user-definitions.js |
| noteNames | 27651 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27670 | 8 | — | 0380-user-definitions.js |
| noArgument | 27679 | 1 | — | 0380-user-definitions.js |
| savedForm | 27681 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27686 | 30 | — | 0380-user-definitions.js |
| renameDef | 27720 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27731 | 5 | — | 0380-user-definitions.js |
| defsNow | 27737 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27743 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27759 | 1 | — | 0380-user-definitions.js |
| openDefs | 27760 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27915 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27923 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27942 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27970 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27980 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27981 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27990 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28001 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28011 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28055 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28076 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28088 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28101 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28114 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28115 | 28 | — | 0400-history-search-selection.js |
| selKey | 28148 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28149 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28173 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28198 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28206 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28235 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28243 | 12 | — | 0400-history-search-selection.js |
| selMore | 28255 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28328 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28333 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28345 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28346 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28362 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28371 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28401 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28415 | 7 | — | 0410-memory-keys.js |
| showMemory | 28422 | 10 | — | 0410-memory-keys.js |
| memOp | 28438 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28457 | 1 | — | 0410-memory-keys.js |
| memRecall | 28466 | 3 | — | 0410-memory-keys.js |
| memAdd | 28471 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28541 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28547 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28564 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28569 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28586 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28596 | 5 | — | 0420-what-is-new.js |
| CARDS | 28603 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28611 | 5 | — | 0420-what-is-new.js |
| closeNews | 28618 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28619 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28663 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28686 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28687 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28690 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28701 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28703 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28732 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28742 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28747 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28756 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28806 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28808 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28824 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28834 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28844 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28852 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28854 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28875 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28897 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28915 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28924 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28941 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28944 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28950 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28959 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28969 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28980 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29005 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29009 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29016 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29037 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29038 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29052 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29058 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29064 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29079 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29183 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29190 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29218 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29224 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29233 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29240 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29247 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29249 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29255 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29260 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29265 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29266 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29267 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29276 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29281 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29292 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29299 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29323 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29326 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29343 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29374 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29381 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29384 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29387 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29391 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29402 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29421 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29643 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29661 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29663 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29671 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29675 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29682 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29691 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29698 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29705 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29733 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29734 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29738 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29750 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29764 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29826 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29859 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29946 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29959 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29996 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29998 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30000 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30003 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30010 | 1 | — | 0440-everyday-calculations.js |
| grown | 30013 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30015 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30094 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30096 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30135 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30144 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30149 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30151 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30166 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30184 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30188 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30247 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30257 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30267 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30365 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30439 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30488 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30565 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30609 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30619 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30679 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30686 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30688 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30715 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30716 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30762 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30777 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30781 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30787 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30793 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30840 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30856 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30858 | 5 | — | 0460-statistics-1.js |
| statNum | 30864 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30879 | 5 | — | 0460-statistics-1.js |
| statVal | 30888 | 4 | — | 0460-statistics-1.js |
| statPlain | 30900 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30911 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30923 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30935 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30948 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30955 | 4 | — | 0460-statistics-1.js |
| statMedian | 30965 | 1 | — | 0460-statistics-1.js |
| statSum | 30969 | 5 | — | 0460-statistics-1.js |
| statOne | 30975 | 17 | — | 0460-statistics-1.js |
| allSame | 30995 | 1 | — | 0460-statistics-1.js |
| statLine | 30998 | 17 | — | 0460-statistics-1.js |
| statR2 | 31017 | 10 | — | 0460-statistics-1.js |
| statModels | 31028 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31148 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31162 | 1 | — | 0460-statistics-1.js |
| notePut | 31163 | 1 | — | 0460-statistics-1.js |
| noteSum | 31164 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31165 | 21 | — | 0460-statistics-1.js |
| slipKey | 31214 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31216 | 155 | — | 0460-statistics-1.js |
| importDecode | 31386 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31404 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31425 | 7 | — | 0460-statistics-1.js |
| importParse | 31433 | 33 | — | 0460-statistics-1.js |
| importFailText | 31466 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31477 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31492 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31568 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31592 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31598 | 2 | — | 0460-statistics-1.js |
| noteWord | 31602 | 1 | — | 0460-statistics-1.js |
| noteUses | 31604 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31618 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32312 | 9 | — | 0470-statistics-2.js |
| DISTS | 32322 | 7 | — | 0470-statistics-2.js |
| distCheck | 32331 | 7 | — | 0470-statistics-2.js |
| distPdf | 32339 | 14 | — | 0470-statistics-2.js |
| distMoments | 32374 | 7 | — | 0470-statistics-2.js |
| distRange | 32381 | 8 | — | 0470-statistics-2.js |
| distExpr | 32395 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32412 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32455 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32483 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32499 | 8 | — | 0470-statistics-2.js |
| tickNum | 32507 | 1 | — | 0470-statistics-2.js |
| binStep | 32511 | 10 | — | 0470-statistics-2.js |
| statPoly | 32522 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32543 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32545 | 1 | — | 0470-statistics-2.js |
| statsNow | 32551 | 1 | — | 0470-statistics-2.js |
| statsWith | 32558 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32570 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32593 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32607 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33357 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33361 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33362 | 1 | — | 0470-statistics-2.js |
| unitKind | 33373 | 1 | — | 0470-statistics-2.js |
| convUnits | 33376 | 1 | — | 0470-statistics-2.js |
| unitShort | 33378 | 1 | — | 0470-statistics-2.js |
| unitName | 33380 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33382 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33383 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33385 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33387 | 4 | — | 0470-statistics-2.js |
| plainText | 33397 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33399 | 6 | — | 0470-statistics-2.js |
| currencySign | 33406 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33411 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33413 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33416 | 1 | — | 0470-statistics-2.js |
| unitParts | 33418 | 12 | — | 0470-statistics-2.js |
| unitFind | 33431 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33445 | 33 | — | 0470-statistics-2.js |
| openConverter | 33480 | 5 | — | 0470-statistics-2.js |
| convertPane | 33492 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33499 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33953 | 1 | — | 0480-tools-1.js |
| toolMatches | 33954 | 6 | — | 0480-tools-1.js |
| toolTexts | 33965 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33978 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33987 | 4 | — | 0480-tools-1.js |
| toolMoment | 33996 | 1 | — | 0480-tools-1.js |
| toolCopy | 33997 | 1 | — | 0480-tools-1.js |
| toolKeep | 33998 | 1 | — | 0480-tools-1.js |
| toolMemo | 34000 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34001 | 1 | — | 0480-tools-1.js |
| itApi | 34002 | 8 | — | 0480-tools-1.js |
| loadCAD | 34011 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34017 | 4 | — | 0480-tools-1.js |
| cadApi | 34021 | 12 | — | 0480-tools-1.js |
| openCAD | 34033 | 4 | — | 0480-tools-1.js |
| pickCad | 34039 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34064 | 8 | — | 0480-tools-1.js |
| cadArrived | 34072 | 26 | — | 0480-tools-1.js |
| loadAR | 34099 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34102 | 4 | — | 0480-tools-1.js |
| arApi | 34108 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34115 | 3 | — | 0480-tools-1.js |
| loadTech | 34121 | 4 | — | 0480-tools-1.js |
| jsonOf | 34125 | 1 | — | 0480-tools-1.js |
| techApi | 34126 | 23 | — | 0480-tools-1.js |
| openTech | 34149 | 3 | — | 0480-tools-1.js |
| openToolLine | 34153 | 1 | — | 0480-tools-1.js |
| itKindOf | 34158 | 17 | — | 0480-tools-1.js |
| itWork | 34175 | 4 | — | 0480-tools-1.js |
| itPreview | 34180 | 8 | — | 0480-tools-1.js |
| itCommit | 34189 | 13 | — | 0480-tools-1.js |
| updateItBand | 34205 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34221 | 3 | — | 0480-tools-1.js |
| useTool | 34224 | 11 | — | 0480-tools-1.js |
| toolRow | 34235 | 5 | — | 0480-tools-1.js |
| openTools | 34240 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34306 | 2 | — | 0480-tools-1.js |
| PV | 34309 | 23 | — | 0480-tools-1.js |
| PHYS | 34334 | 146 | — | 0480-tools-1.js |
| sigDigits | 34481 | 8 | — | 0480-tools-1.js |
| sigRound | 34493 | 16 | — | 0480-tools-1.js |
| unitShow | 34510 | 1 | — | 0480-tools-1.js |
| supNum | 34511 | 1 | — | 0480-tools-1.js |
| unitDim | 34514 | 8 | — | 0480-tools-1.js |
| closedExpr | 34525 | 1 | — | 0480-tools-1.js |
| physValue | 34526 | 16 | — | 0480-tools-1.js |
| physParse | 34543 | 6 | — | 0480-tools-1.js |
| physAsk | 34562 | 1 | — | 0480-tools-1.js |
| physGate | 34564 | 21 | — | 0480-tools-1.js |
| physSolve | 34585 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34637 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34834 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34835 | 1 | — | 0480-tools-1.js |
| prRng | 34838 | 5 | — | 0480-tools-1.js |
| prGcd | 34843 | 1 | — | 0480-tools-1.js |
| prQ | 34844 | 1 | — | 0480-tools-1.js |
| prQtext | 34845 | 1 | — | 0480-tools-1.js |
| prPoly | 34848 | 9 | — | 0480-tools-1.js |
| prMake | 34858 | 75 | — | 0480-tools-1.js |
| prSteps | 34934 | 1 | — | 0480-tools-1.js |
| prAsk | 34935 | 6 | — | 0480-tools-1.js |
| prAnswer | 34942 | 8 | — | 0480-tools-1.js |
| prParts | 34951 | 7 | — | 0480-tools-1.js |
| prJudge | 34959 | 23 | — | 0480-tools-1.js |
| prHint | 34983 | 11 | — | 0480-tools-1.js |
| prRedo | 34994 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34995 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34996 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35000 | 2 | — | 0480-tools-1.js |
| prIsIT | 35002 | 1 | — | 0480-tools-1.js |
| prSub | 35003 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35004 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35005 | 76 | — | 0480-tools-1.js |
| prAskIT | 35081 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35107 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35119 | 18 | — | 0480-tools-1.js |
| prHintIT | 35138 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35166 | 32 | — | 0480-tools-1.js |
| itGoName | 35314 | 6 | — | 0490-tools-2.js |
| itGo | 35320 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35325 | 23 | — | 0490-tools-2.js |
| openITIndex | 35348 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35362 | 13 | — | 0490-tools-2.js |
| prPrint | 35375 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35385 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35495 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35579 | 1 | — | 0490-tools-2.js |
| cardOf | 35588 | 1 | — | 0490-tools-2.js |
| levelName | 35589 | 1 | — | 0490-tools-2.js |
| openLearn | 35590 | 30 | — | 0490-tools-2.js |
| cardGraph | 35621 | 37 | — | 0490-tools-2.js |
| cardExample | 35662 | 18 | — | 0490-tools-2.js |
| cardSection | 35680 | 1 | — | 0490-tools-2.js |
| symLearned | 35697 | 1 | — | 0490-tools-2.js |
| symDictInto | 35698 | 25 | — | 0490-tools-2.js |
| symExample | 35727 | 7 | — | 0490-tools-2.js |
| symSlider | 35735 | 28 | — | 0490-tools-2.js |
| openSymCard | 35764 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35791 | 33 | — | 0490-tools-2.js |
| openCard | 35825 | 34 | — | 0490-tools-2.js |
| autoArgs | 35860 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35861 | 27 | — | 0490-tools-2.js |
| keyWhere | 35892 | 8 | — | 0490-tools-2.js |
| howShown | 35900 | 1 | — | 0490-tools-2.js |
| howGo | 35901 | 1 | — | 0490-tools-2.js |
| howRow | 35902 | 9 | — | 0490-tools-2.js |
| cardForLine | 35912 | 24 | — | 0490-tools-2.js |
| cardKeys | 35937 | 1 | — | 0490-tools-2.js |
| cardHow | 35942 | 7 | — | 0490-tools-2.js |
| lsE | 35950 | 1 | — | 0490-tools-2.js |
| lsS | 35951 | 1 | — | 0490-tools-2.js |
| ownText | 35953 | 1 | — | 0490-tools-2.js |
| lessonFill | 35964 | 10 | — | 0490-tools-2.js |
| prHow | 35976 | 1 | — | 0490-tools-2.js |
| unitSheet | 35979 | 10 | — | 0490-tools-2.js |
| newestLine | 35992 | 1 | — | 0490-tools-2.js |
| openToolId | 35993 | 1 | — | 0490-tools-2.js |
| open3dTry | 35994 | 7 | — | 0490-tools-2.js |
| needLine | 36001 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36002 | 36 | — | 0490-tools-2.js |
| openAppCard | 36038 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36057 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36062 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36070 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36082 | 8 | — | 0500-lists.js |
| openLists | 36090 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36114 | 2 | — | 0510-result-actions.js |
| copyActs | 36116 | 1 | — | 0510-result-actions.js |
| valueSheet | 36117 | 6 | — | 0510-result-actions.js |
| resultSheet | 36131 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36144 | 7 | — | 0510-result-actions.js |
| keepResult | 36159 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36169 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36342 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36550 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36593 | 1 | — | 0520-settings.js |
| updateChips | 36594 | 12 | — | 0520-settings.js |
| fitBar | 36614 | 6 | — | 0520-settings.js |
| fitEntry | 36639 | 27 | — | 0520-settings.js |
| fieldInSight | 36668 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36678 | 10 | — | 0520-settings.js |
| precisionOther | 36689 | 6 | — | 0520-settings.js |
| cycle | 36695 | 7 | — | 0520-settings.js |
| quickNow | 36706 | 1 | — | 0520-settings.js |
| quickSheet | 36707 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36729 | 6 | — | 0520-settings.js |
| saveSettings | 36740 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36758 | 5 | — | 0530-about.js |
| shareApp | 36764 | 6 | — | 0530-about.js |
| sendFeedback | 36772 | 9 | — | 0530-about.js |
| openAbout | 36781 | 51 | — | 0530-about.js |
| loadLicenses | 36833 | 10 | — | 0530-about.js |
| openLicenses | 36843 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36872 | 1 | — | 0540-pro.js |
| proPrompt | 36878 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36915 | 5 | — | 0540-pro.js |
| openTerms | 36923 | 1 | — | 0540-pro.js |
| cautionLine | 36929 | 4 | — | 0540-pro.js |
| joinSentences | 36934 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36939 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36951 | 1 | — | 0540-pro.js |
| PRO_LINE | 36953 | 24 | — | 0540-pro.js |
| PRO_INFO | 36978 | 32 | — | 0540-pro.js |
| proFeatures | 37014 | 7 | — | 0540-pro.js |
| proIco | 37044 | 6 | — | 0540-pro.js |
| freeFeatures | 37051 | 6 | — | 0540-pro.js |
| openPro | 37057 | 7 | — | 0540-pro.js |
| proStrip | 37068 | 18 | — | 0540-pro.js |
| fillPro | 37086 | 78 | — | 0540-pro.js |
| buyPro | 37164 | 4 | — | 0540-pro.js |
| restorePro | 37168 | 5 | — | 0540-pro.js |
| proChanged | 37174 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37190 | 30 | — | 0550-export.js |
| plainNumber | 37225 | 4 | — | 0550-export.js |
| clearHistImport | 37237 | 4 | histImport | 0550-export.js |
| importHistory | 37241 | 6 | histImport | 0550-export.js |
| csvContext | 37262 | 6 | — | 0550-export.js |
| readContext | 37268 | 13 | — | 0550-export.js |
| mapSnapshot | 37281 | 1 | — | 0550-export.js |
| fitFormOk | 37286 | 1 | — | 0550-export.js |
| histArith | 37287 | 1 | — | 0550-export.js |
| histValueOk | 37288 | 1 | — | 0550-export.js |
| saysExact | 37291 | 1 | — | 0550-export.js |
| keptValueOk | 37292 | 1 | — | 0550-export.js |
| histDec | 37300 | 1 | — | 0550-export.js |
| histKindCell | 37308 | 1 | — | 0550-export.js |
| histValueCell | 37316 | 1 | — | 0550-export.js |
| histSolFits | 37319 | 9 | — | 0550-export.js |
| histValueFits | 37331 | 21 | — | 0550-export.js |
| histToolFromFile | 37356 | 15 | — | 0550-export.js |
| exprForm | 37375 | 1 | — | 0550-export.js |
| histKeyExpr | 37376 | 1 | — | 0550-export.js |
| histFromComma | 37378 | 7 | — | 0550-export.js |
| histFromFile | 37389 | 6 | — | 0550-export.js |
| histExprFromFile | 37398 | 4 | — | 0550-export.js |
| histMinute | 37404 | 1 | — | 0550-export.js |
| histFileSame | 37417 | 23 | — | 0550-export.js |
| histAnswerKey | 37443 | 6 | — | 0550-export.js |
| histSameLine | 37452 | 2 | — | 0550-export.js |
| renumberRead | 37458 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37473 | 6 | — | 0550-export.js |
| parseHistoryFile | 37480 | 94 | — | 0550-export.js |
| histCsvKey | 37599 | 1 | — | 0550-export.js |
| readHistoryFile | 37608 | 85 | histPinned | 0550-export.js |
| historyFileText | 37697 | 1 | — | 0550-export.js |
| exportHistory | 37700 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37731 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37736 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37744 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37754 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37760 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37769 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37787 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37817 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37840 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37847 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37884 | 7 | — | 0570-back-pause.js |
| resetKeys | 37895 | 5 | — | 0570-back-pause.js |
| resetSheet | 37900 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37925 | 12 | — | 0570-back-pause.js |
| undoReady | 37939 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37943 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37945 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37948 | 7 | — | 0570-back-pause.js |
| resetAll | 37955 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37985 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37994 | 23 | — | 0570-back-pause.js |
| defsOf | 38017 | 1 | — | 0570-back-pause.js |
| namesGone | 38019 | 10 | — | 0570-back-pause.js |
| putBackLater | 38032 | 7 | — | 0570-back-pause.js |
| lostSheet | 38041 | 10 | — | 0570-back-pause.js |
| resetUndo | 38051 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38112 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38121 | 4 | — | 0570-back-pause.js |
| plainObj | 38125 | 1 | — | 0570-back-pause.js |
| keptInner | 38127 | 1 | — | 0570-back-pause.js |
| nameOk | 38129 | 1 | — | 0570-back-pause.js |
| textOk | 38130 | 1 | — | 0570-back-pause.js |
| defVarOk | 38131 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38132 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38135 | 2 | — | 0570-back-pause.js |
| backupValue | 38138 | 57 | — | 0570-back-pause.js |
| backupCheck | 38198 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38247 | 4 | — | 0570-back-pause.js |
| utf8Size | 38272 | 10 | — | 0570-back-pause.js |
| megabytes | 38282 | 1 | — | 0570-back-pause.js |
| groupedInt | 38283 | 1 | — | 0570-back-pause.js |
| backupOver | 38285 | 35 | — | 0570-back-pause.js |
| backupData | 38321 | 24 | — | 0570-back-pause.js |
| backupExport | 38345 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38382 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38396 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38414 | 13 | — | 0570-back-pause.js |
| backupArrived | 38428 | 7 | — | 0570-back-pause.js |
| backupSheet | 38436 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38466 | 1 | — | 0570-back-pause.js |
| defineEach | 38468 | 13 | — | 0570-back-pause.js |
| backupApply | 38481 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38532 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38533 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38566 | 3 | — | 0580-boot.js |
| activeSkin | 38569 | 1 | — | 0580-boot.js |
| skinFace | 38571 | 6 | — | 0580-boot.js |
| openSettingAt | 38578 | 8 | — | 0580-boot.js |
| openThemes | 38587 | 5 | — | 0580-boot.js |
| closeSkinTip | 38597 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38598 | 21 | skinTip | 0580-boot.js |
| tellBars | 38622 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38632 | 7 | — | 0580-boot.js |
| addKeyHint | 38640 | 4 | — | 0580-boot.js |
| syncKeyHints | 38644 | 6 | — | 0580-boot.js |
| fitKeyHints | 38652 | 13 | — | 0580-boot.js |
| applyTheme | 38666 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38697 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38722 | 19 | — | 0580-boot.js |
| chooseLanguage | 38744 | 5 | — | 0580-boot.js |
| langAutoLabel | 38750 | 5 | — | 0580-boot.js |
| langAutoNote | 38755 | 1 | — | 0580-boot.js |
| setLanguage | 38756 | 25 | — | 0580-boot.js |
| boot | 38805 | 29 | — | 0580-boot.js |
| startupMark | 38839 | 8 | — | 0580-boot.js |
| startEngine | 38847 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
